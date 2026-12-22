import { apiErrorFrom, networkError } from "./apiError";

const urlBase = "http://localhost:3000";

export type customerUpdate = {
  email: string;
  address: {
    city: string;
    neighborhood: string;
    street: string;
  };
  phoneNumber: {
    countryCode: string;
    number: string;
  };
  nit?: {
    digits: string;
    verificationDigit: string;
  };
};

/** Ejecuta una petición e interpreta sus errores según el contrato del backend. */
async function requestJson(url: string, init?: RequestInit) {
  let response: Response;
  try {
    response = await fetch(url, init);
  } catch {
    // Sin respuesta HTTP: problema de red/conexión.
    throw networkError();
  }

  if (!response.ok) {
    // 400/404/409/500 con cuerpo { error: { code, message } }.
    throw await apiErrorFrom(response);
  }

  return await response.json();
}

export type customer = {
  name: string;
  email: string;
  identification: string;
  address: {
    city: string;
    neighborhood: string;
    street: string;
  };
  phoneNumber: {
    countryCode: string;
    number: string;
  };
  nit?: {
    digits: string;
    verificationDigit: string;
  };
};

/**
 * Busca clientes en el backend.
 * GET /customers?name=... (coincidencia parcial) o
 * GET /customers?identification=... (coincidencia exacta).
 * Si la consulta son solo dígitos se busca por identificación; si no, por nombre.
 */
export async function searchCustomers(consulta: string) {
  const texto = consulta.trim();
  const parametro = /^\d+$/.test(texto) ? "identification" : "name";

  return await requestJson(
    `${urlBase}/customers?${parametro}=${encodeURIComponent(texto)}`,
  );
}

export async function createCustomer(customer: customer) {
  return await requestJson(`${urlBase}/customers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer),
  });
}

/**
 * Obtiene un cliente por su id.
 * GET /customers/:id → 200 { customer } | 404 { error } (CUSTOMER_NOT_FOUND).
 */
export async function getCustomerById(id: string) {
  return await requestJson(
    `${urlBase}/customers/${encodeURIComponent(id)}`,
  );
}

/**
 * Actualiza los datos editables de un cliente.
 * PUT /customers/:id → 200 { message, customer } | 400 | 404.
 * Ojo: si el body no incluye `nit`, el backend elimina el NIT registrado.
 */
export async function updateCustomer(id: string, datos: customerUpdate) {
  return await requestJson(
    `${urlBase}/customers/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    },
  );
}
