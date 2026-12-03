/**
 * Contrato de errores del backend (middleware ErrorHandler):
 * HTTP status + cuerpo { error: { code, message } }.
 *
 * Esta capa solo modela el error técnico. La traducción a mensajes
 * para el usuario vive en la capa de presentación.
 */

/**
 * Códigos conocidos del backend: INVALID_INPUT, NOT_FOUND,
 * INTERNAL_ERROR, CUSTOMER_ALREADY_EXISTS (y CLIENT_ERROR para otros 4xx).
 * status 0 = la petición no recibió respuesta (error de conexión).
 */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

/** Convierte una respuesta HTTP no exitosa en un ApiError interpretando el cuerpo del middleware. */
export async function apiErrorFrom(response: Response): Promise<ApiError> {
  let code = "UNKNOWN_ERROR";
  let message = `Error HTTP ${response.status}`;

  try {
    const body = (await response.json()) as {
      error?: { code?: unknown; message?: unknown };
    };
    if (typeof body?.error?.code === "string") code = body.error.code;
    if (typeof body?.error?.message === "string") message = body.error.message;
  } catch {
    // Respuesta sin cuerpo JSON: se conserva el mensaje técnico por defecto.
  }

  return new ApiError(response.status, code, message);
}

/** Error de red: la petición nunca llegó a recibir una respuesta HTTP. */
export function networkError(): ApiError {
  return new ApiError(
    0,
    "NETWORK_ERROR",
    "No se pudo conectar con el servidor",
  );
}
