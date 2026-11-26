export class DomainError extends Error {
  constructor(
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class InvalidInputError extends DomainError {
  constructor(message: string) {
    super("INVALID_INPUT", message);

    this.name = "InvalidInputError";
  }
}
