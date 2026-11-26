import { type CustomerRepository } from "../../../application/customer/ports/CustomerRepository.js";
import type { Customer } from "../../../domain/customer/Customer.js";
import { Identification } from "../../../domain/customer/Identification.js";

export class InMemoryCustomerRepository implements CustomerRepository {
  private customers: Customer[] = [];

  async save(customer: Customer): Promise<void> {
    this.customers.push(customer);
  }

  findAll(): Customer[] {
    return this.customers;
  }

  async existsByIdentification(
    identification: Identification,
  ): Promise<boolean> {
    const targetIdentification = identification.getValue();
    return this.customers.some(
      (customer) => customer.getValue().identification === targetIdentification,
    );
  }
}
