import type { Customer } from "../../../domain/customer/Customer.js";
import type { CustomerId } from "../../../domain/customer/CustomerId.js";
import type { Identification } from "../../../domain/customer/Identification.js";

export interface CustomerSearchCriteria {
  identification?: string | undefined;
  name?: string | undefined;
}

export interface CustomerRepository {
  save(customer: Customer): Promise<void>;
  existsByIdentification(identification: Identification): Promise<boolean>;
  search(params: CustomerSearchCriteria): Promise<Customer[]>;
  getById(id: CustomerId): Promise<Customer | null>;
}
