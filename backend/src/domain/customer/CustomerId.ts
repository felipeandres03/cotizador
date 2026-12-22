import { EntityPrefix } from "../shared/EntityPrefix.js";
import { InvalidInputError } from "../shared/Errors.js";

export class CustomerId {
  private static readonly PREFIX = EntityPrefix.CUSTOMER;
  private readonly id: string;

  constructor(id: string) {
    if (!this.validateId(id)) {
      throw new InvalidInputError("El identificador del cliente no es válido");
    }
    this.id = id;
  }

  private validateId(id: string): boolean {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      id,
    );
  }

  static fromValue(value: string): CustomerId {
    const hasValidPrefix = value.startsWith(`${CustomerId.PREFIX}-`);
    if (!hasValidPrefix) {
      throw new InvalidInputError(
        "El identificador del cliente no tiene el prefijo correcto",
      );
    }

    const id = value.slice(CustomerId.PREFIX.length + 1);
    return new CustomerId(id);
  }

  getValue(): string {
    return `${CustomerId.PREFIX}-${this.id}`;
  }
}
