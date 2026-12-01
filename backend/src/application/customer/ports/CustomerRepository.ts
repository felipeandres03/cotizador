import { Customer } from "../../../domain/customer/Customer.js";
import { Identification } from "../../../domain/customer/Identification.js";

export interface CustomerSearchCriteria {
  identification?: string | undefined;
  name?: string | undefined;
}

export interface CustomerRepository {
  save(customer: Customer): Promise<void>;
  existsByIdentification(identification: Identification): Promise<boolean>;
  search(params: CustomerSearchCriteria): Promise<Customer[]>;
}
