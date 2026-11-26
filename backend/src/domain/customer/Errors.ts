import { DomainError } from "../shared/Errors.js";

export class CustomerAlreadyExistsError extends DomainError {
  constructor(identification: string) {
    super(
      "CUSTOMER_ALREADY_EXISTS",
      `El cliente con identificación ${identification} ya existe.`,
    );
    this.name = "CustomerAlreadyExistsError";
  }
}
