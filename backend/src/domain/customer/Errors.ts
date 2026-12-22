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

export class CustomerNotFoundError extends DomainError {
  constructor(id: string) {
    super("CUSTOMER_NOT_FOUND", `El cliente con id ${id} no existe.`);
    this.name = "CustomerNotFoundError";
  }
}
