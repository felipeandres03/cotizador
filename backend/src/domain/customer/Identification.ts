import { InvalidInputError } from "../shared/Errors.js";

export class Identification {
  private readonly value: string;

  constructor(value: string) {
    if (
      !this.isValidIdentification(value) ||
      value.length < 3 ||
      value.length > 10
    ) {
      throw new InvalidInputError(
        "Identificación inválida. Asegúrese de que sea un número válido.",
      );
    }

    this.value = value;
  }

  private isValidIdentification(value: string): boolean {
    return /^\d+$/.test(value);
  }

  getValue(): string {
    return this.value;
  }
}
