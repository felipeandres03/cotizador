import type { UpdateCustomerInput } from "../../../application/customer/UpdateCustomer.js";
import type { CreateCustomerInput } from "../../../application/customer/CreateCustomer.js";
import { InvalidInputError } from "../../../domain/shared/Errors.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requireString(value: unknown, field: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new InvalidInputError(
      `El campo ${field} es obligatorio y debe ser texto`,
    );
  }
  return value;
}

export function parseUpdateCustomerBody(body: unknown): UpdateCustomerInput {
  if (!isRecord(body)) {
    throw new InvalidInputError("El cuerpo debe ser un objeto JSON");
  }

  const address = body.address;
  if (!isRecord(address)) {
    throw new InvalidInputError('El campo "address" es obligatorio');
  }

  const phoneNumber = body.phoneNumber;
  if (!isRecord(phoneNumber)) {
    throw new InvalidInputError('El campo "phoneNumber" es obligatorio');
  }

  const rawNit = body.nit;
  if (rawNit !== undefined && rawNit !== null && !isRecord(rawNit)) {
    throw new InvalidInputError('El campo "nit" debe ser un objeto');
  }

  return {
    email: requireString(body.email, "email"),
    address: {
      city: requireString(address.city, "address.city"),
      neighborhood: requireString(address.neighborhood, "address.neighborhood"),
      street: requireString(address.street, "address.street"),
    },
    phoneNumber: {
      countryCode: requireString(
        phoneNumber.countryCode,
        "phoneNumber.countryCode",
      ),
      number: requireString(phoneNumber.number, "phoneNumber.number"),
    },
    nit: isRecord(rawNit)
      ? {
          digits: requireString(rawNit.digits, "nit.digits"),
          verificationDigit: requireString(
            rawNit.verificationDigit,
            "nit.verificationDigit",
          ),
        }
      : undefined,
  };
}

export function parseCreateCustomerBody(body: unknown): CreateCustomerInput {
  if (!isRecord(body)) {
    throw new InvalidInputError("El cuerpo debe ser un objeto JSON");
  }
  const address = body.address;
  if (!isRecord(address)) {
    throw new InvalidInputError('El campo "address" es obligatorio');
  }

  const phoneNumber = body.phoneNumber;
  if (!isRecord(phoneNumber)) {
    throw new InvalidInputError('El campo "phoneNumber" es obligatorio');
  }

  const rawNit = body.nit;
  if (rawNit !== undefined && rawNit !== null && !isRecord(rawNit)) {
    throw new InvalidInputError('El campo "nit" debe ser un objeto');
  }

  return {
    name: requireString(body.name, "name"),
    identification: requireString(body.identification, "identification"),
    email: requireString(body.email, "email"),
    address: {
      city: requireString(address.city, "address.city"),
      neighborhood: requireString(address.neighborhood, "address.neighborhood"),
      street: requireString(address.street, "address.street"),
    },
    phoneNumber: {
      countryCode: requireString(
        phoneNumber.countryCode,
        "phoneNumber.countryCode",
      ),
      number: requireString(phoneNumber.number, "phoneNumber.number"),
    },
    nit: isRecord(rawNit)
      ? {
          digits: requireString(rawNit.digits, "nit.digits"),
          verificationDigit: requireString(
            rawNit.verificationDigit,
            "nit.verificationDigit",
          ),
        }
      : undefined,
  };
}
