import type { CustomerRepository } from "./ports/CustomerRepository.js";
import type { Customer } from "../../domain/customer/Customer.js";
import type { CustomerId } from "../../domain/customer/CustomerId.js";
import { Address } from "../../domain/customer/Address.js";
import { Email } from "../../domain/customer/Email.js";
import { PhoneNumber } from "../../domain/customer/PhoneNumber.js";
import { Nit } from "../../domain/customer/Nit.js";
import { CustomerNotFoundError } from "../../domain/customer/Errors.js";

export interface UpdateCustomerInput {
  email: string;
  address: { city: string; neighborhood: string; street: string };
  phoneNumber: { countryCode: string; number: string };
  nit?: { digits: string; verificationDigit: string } | undefined;
}

export class UpdateCustomer {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async execute(
    customerId: CustomerId,
    customerData: UpdateCustomerInput,
  ): Promise<Customer> {
    // 1. Cargar
    const existingCustomer = await this.customerRepository.getById(customerId);
    if (!existingCustomer) {
      throw new CustomerNotFoundError(customerId.getValue());
    }

    // 2. Construir y validar todo
    const email = new Email(customerData.email);
    const address = new Address(
      customerData.address.city,
      customerData.address.neighborhood,
      customerData.address.street,
    );
    const phoneNumber = new PhoneNumber(
      customerData.phoneNumber.countryCode,
      customerData.phoneNumber.number,
    );
    const nit = customerData.nit
      ? new Nit(customerData.nit.digits, customerData.nit.verificationDigit)
      : undefined;

    // 3. Aplicar
    existingCustomer.changeEmail(email);
    existingCustomer.changeAddress(address);
    existingCustomer.changePhoneNumber(phoneNumber);
    if (nit) {
      existingCustomer.changeNit(nit);
    } else {
      existingCustomer.removeNit();
    }

    // 4. Persistir y devolver
    await this.customerRepository.save(existingCustomer);
    return existingCustomer;
  }
}
