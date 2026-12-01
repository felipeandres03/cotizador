import {
  type CustomerRepository,
  type CustomerSearchCriteria,
} from "./ports/CustomerRepository.js";
import { type Customer } from "../../domain/customer/Customer.js";

export class SearchCustomers {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async execute(params: CustomerSearchCriteria): Promise<Customer[]> {
    const criteria: CustomerSearchCriteria = {
      identification: params.identification?.trim() || undefined,
      name: params.name?.trim() || undefined,
    };

    return this.customerRepository.search(criteria);
  }
}
