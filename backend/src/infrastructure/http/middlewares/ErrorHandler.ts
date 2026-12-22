import {
  type Request,
  type Response,
  type ErrorRequestHandler,
  type NextFunction,
} from "express";
import { DomainError } from "../../../domain/shared/Errors.js";

const errorStatusMap: Record<string, number> = {
  INVALID_INPUT: 400,
  CUSTOMER_NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
  CUSTOMER_ALREADY_EXISTS: 409,
};

const httpStatusCodes: Record<number, string> = {
  400: "CLIENT_ERROR",
  404: "ROUTE_NOT_FOUND",
};

type NormalizedError = {
  status: number;
  code: string;
  message: string;
};

type HttpErrorLike = {
  status?: unknown;
  statusCode?: unknown;
  message?: unknown;
};

function isHttpError(error: unknown): error is HttpErrorLike {
  if (typeof error !== "object" || error === null) {
    return false;
  }
  const httpError = error as HttpErrorLike;
  return (
    typeof httpError.status === "number" ||
    typeof httpError.statusCode === "number"
  );
}

function resolveHttpStatus(error: HttpErrorLike): number {
  if (typeof error.status === "number") {
    return error.status;
  }
  if (typeof error.statusCode === "number") {
    return error.statusCode;
  }
  return 500;
}

function normalizeError(err: unknown): NormalizedError {
  if (err instanceof DomainError) {
    return {
      status: errorStatusMap[err.code] ?? 500,
      code: err.code,
      message: err.message,
    };
  }

  if (isHttpError(err)) {
    const status = resolveHttpStatus(err);
    if (status >= 400 && status < 500) {
      return {
        status,
        code: httpStatusCodes[status] ?? "CLIENT_ERROR",
        message:
          typeof err.message === "string"
            ? err.message
            : "error en la solicitud",
      };
    }
    const serverStatus = status >= 500 && status < 600 ? status : 500;
    return {
      status: serverStatus,
      code: "INTERNAL_ERROR",
      message: "Internal Server Error",
    };
  }

  return {
    status: 500,
    code: "INTERNAL_ERROR",
    message: "Internal Server Error",
  };
}

export function ErrorHandler(): ErrorRequestHandler {
  return (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const { status, code, message } = normalizeError(err);

    if (status >= 500) {
      console.error(err);
    }

    res.status(status).json({
      error: {
        code: code,
        message: message,
      },
    });
  };
}
