import {
  type CustomerRepository,
  type CustomerSearchCriteria,
} from "../../../application/customer/ports/CustomerRepository.js";
import type { Customer } from "../../../domain/customer/Customer.js";
import type { CustomerId } from "../../../domain/customer/CustomerId.js";
import { Identification } from "../../../domain/customer/Identification.js";

export class InMemoryCustomerRepository implements CustomerRepository {
  private customers: Customer[] = [];

  async save(customer: Customer): Promise<void> {
    const targetId = customer.getValue().id;
    const existCustomerIndex = this.customers.findIndex(
      (customer) => customer.getValue().id === targetId,
    );
    if (existCustomerIndex !== -1) {
      this.customers[existCustomerIndex] = customer;
    } else {
      this.customers.push(customer);
    }
  }

  async existsByIdentification(
    identification: Identification,
  ): Promise<boolean> {
    const targetIdentification = identification.getValue();
    return this.customers.some(
      (customer) => customer.getValue().identification === targetIdentification,
    );
  }

  async search(params: CustomerSearchCriteria): Promise<Customer[]> {
    const normalizeText = (value: string): string =>
      value
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .toLowerCase();

    const identification = params.identification;
    const name = params.name ? normalizeText(params.name) : undefined;

    return this.customers
      .filter((customer) => {
        const data = customer.getValue();

        const matchesIdentification = identification
          ? data.identification === identification
          : true;

        const matchesName = name
          ? normalizeText(data.name).includes(name)
          : true;

        return matchesIdentification && matchesName;
      })
      .sort((a, b) => a.getValue().name.localeCompare(b.getValue().name));
  }

  async getById(id: CustomerId): Promise<Customer | null> {
    const targetId = id.getValue();
    const customer = this.customers.find(
      (customer) => customer.getValue().id === targetId,
    );
    return customer ?? null;
  }
}
