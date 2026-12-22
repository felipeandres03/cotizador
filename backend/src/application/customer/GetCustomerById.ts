import type { CustomerRepository } from "./ports/CustomerRepository.js";
import type { Customer } from "../../domain/customer/Customer.js";
import type { CustomerId } from "../../domain/customer/CustomerId.js";
import { CustomerNotFoundError } from "../../domain/customer/Errors.js";

export class GetCustomerById {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async execute(id: CustomerId): Promise<Customer> {
    const customer = await this.customerRepository.getById(id);
    if (!customer) {
      throw new CustomerNotFoundError(id.getValue());
    }
    return customer;
  }
}
