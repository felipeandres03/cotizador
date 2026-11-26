import { Customer } from "../../../domain/customer/Customer.js";
import { Identification } from "../../../domain/customer/Identification.js";

export interface CustomerRepository {
  save(customer: Customer): Promise<void>;
  existsByIdentification(identification: Identification): Promise<boolean>;
}
