import { ApiError } from "../../services/apiError";

/**
 * Traduce un error técnico a un mensaje comprensible para el usuario.
 *
 * - Errores HTTP conocidos: respetan el `message` del contrato del backend.
 * - 409 (cliente duplicado) y 400 (entrada inválida): mensaje específico.
 * - 500 y errores de conexión: mensaje apropiado sin detalles técnicos.
 * - Cualquier otro fallo inesperado: mensaje por defecto.
 */
export function mensajeDeError(
  error: unknown,
  mensajePorDefecto: string,
): string {
  if (!(error instanceof ApiError)) {
    return mensajePorDefecto;
  }

  if (error.status === 0) {
    return "No se pudo conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.";
  }

  if (error.status >= 500) {
    return "El servidor tuvo un problema al procesar la solicitud. Inténtalo de nuevo en unos minutos.";
  }

  if (error.status === 409) {
    return (
      error.message || "Este cliente ya está registrado. Verifica los datos."
    );
  }

  if (error.status === 400) {
    return (
      error.message || "Los datos enviados no son válidos. Revisa el formulario."
    );
  }

  return error.message || mensajePorDefecto;
}
