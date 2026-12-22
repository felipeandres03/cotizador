/**
 * Validaciones de campos de cliente — espejo de las reglas del dominio
 * del backend (domain/customer/*). Compartidas entre el formulario de
 * creación y el de edición para no duplicar lógica.
 */

export function validarNombre(nombre: string): string | undefined {
  if (!nombre.trim()) return "El nombre es obligatorio";
  if (!/^[\p{L}\s]+$/u.test(nombre.trim())) return "Solo letras y espacios";
  return undefined;
}

export function validarEmail(email: string): string | undefined {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return "Correo electrónico inválido";
  return undefined;
}

export function validarIdentificacion(identificacion: string): string | undefined {
  if (
    !/^\d+$/.test(identificacion) ||
    identificacion.length < 3 ||
    identificacion.length > 10
  )
    return "Solo dígitos, entre 3 y 10";
  return undefined;
}

export function validarCiudad(ciudad: string): string | undefined {
  if (!/^[\p{L}\s]+$/u.test(ciudad.trim())) return "Solo letras y espacios";
  return undefined;
}

export function validarBarrio(barrio: string): string | undefined {
  if (!/^[\p{L}\d\s]+$/u.test(barrio.trim()))
    return "Letras, números y espacios";
  return undefined;
}

export function validarCalle(calle: string): string | undefined {
  if (!/^[\p{L}\d\s#.,-]+$/u.test(calle.trim()))
    return "Caracteres no permitidos en la calle";
  return undefined;
}

export function validarTelefono(telefono: string): string | undefined {
  if (!/^\d{10}$/.test(telefono)) return "Debe tener 10 dígitos";
  return undefined;
}

/** Solo aplica cuando hay dígitos de NIT (el NIT es opcional). */
export function validarNitDigitos(digitos: string): string | undefined {
  if (digitos && !/^\d{9}$/.test(digitos))
    return "El NIT debe tener 9 dígitos";
  return undefined;
}

/** Solo aplica cuando hay dígitos de NIT (el NIT es opcional). */
export function validarNitDigitoVerificador(dv: string): string | undefined {
  if (!/^\d$/.test(dv)) return "Un dígito";
  return undefined;
}

/** Acumula los errores de una lista de campos; solo agrega los que tienen mensaje. */
export function acumularErrores<T extends string>(
  campos: Array<[T, () => string | undefined]>,
): Partial<Record<T, string>> {
  const errores: Partial<Record<T, string>> = {};
  for (const [campo, validar] of campos) {
    const mensaje = validar();
    if (mensaje) errores[campo] = mensaje;
  }
  return errores;
}
