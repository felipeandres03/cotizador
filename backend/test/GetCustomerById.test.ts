import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { GetCustomerById } from "../src/application/customer/GetCustomerById.js";
import type { CustomerRepository } from "../src/application/customer/ports/CustomerRepository.js";
import { Customer } from "../src/domain/customer/Customer.js";
import { CustomerId } from "../src/domain/customer/CustomerId.js";
import { Identification } from "../src/domain/customer/Identification.js";
import { Email } from "../src/domain/customer/Email.js";
import { Address } from "../src/domain/customer/Address.js";
import { PhoneNumber } from "../src/domain/customer/PhoneNumber.js";
import { CustomerNotFoundError } from "../src/domain/customer/Errors.js";

const CUSTOMER_UUID = "11111111-1111-4111-8111-111111111111";

function buildCustomer(): Customer {
  return new Customer(
    new CustomerId(CUSTOMER_UUID),
    new Identification("1234567890"),
    "Ana Gomez",
    new Email("ana@mail.com"),
    new Address("Cali", "Centro", "Calle 1 #2-3"),
    new PhoneNumber("+57", "3001234567"),
  );
}

/**
 * Repositorio falso: no usa el adapter en memoria ni el framework HTTP.
 * Solo responde a getById con lo que se le configure y registra el id recibido.
 * Los demás métodos lanzan para detectar si el caso de uso los llama por error.
 */
class FakeCustomerRepository implements CustomerRepository {
  public requestedId: CustomerId | undefined;

  constructor(private readonly response: Customer | null) {}

  async save(_customer: Customer): Promise<void> {
    throw new Error("save() no debería llamarse en este test");
  }

  async existsByIdentification(
    _identification: Identification,
  ): Promise<boolean> {
    throw new Error("existsByIdentification() no debería llamarse en este test");
  }

  async search(): Promise<Customer[]> {
    throw new Error("search() no debería llamarse en este test");
  }

  async getById(id: CustomerId): Promise<Customer | null> {
    this.requestedId = id;
    return this.response;
  }
}

describe("GetCustomerById", () => {
  test("devuelve el cliente cuando el repositorio lo encuentra", async () => {
    const customer = buildCustomer();
    const repository = new FakeCustomerRepository(customer);
    const useCase = new GetCustomerById(repository);
    const id = new CustomerId(CUSTOMER_UUID);

    const result = await useCase.execute(id);

    assert.equal(result, customer);
    assert.equal(repository.requestedId, id);
  });

  test("lanza CustomerNotFoundError cuando el repositorio devuelve null", async () => {
    const repository = new FakeCustomerRepository(null);
    const useCase = new GetCustomerById(repository);
    const id = new CustomerId(CUSTOMER_UUID);

    await assert.rejects(
      () => useCase.execute(id),
      (error: unknown) => {
        assert.ok(error instanceof CustomerNotFoundError);
        assert.equal(error.name, "CustomerNotFoundError");
        assert.equal(error.code, "CUSTOMER_NOT_FOUND");
        assert.match(error.message, /CUST-11111111-1111-4111-8111-111111111111/);
        return true;
      },
    );
  });
});
