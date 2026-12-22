import { useState, type FormEvent } from "react";
import {
  updateCustomer,
  type customerUpdate,
} from "../../services/customers";
import { mensajeDeError } from "./mensajesError";
import {
  acumularErrores,
  validarBarrio,
  validarCalle,
  validarCiudad,
  validarEmail,
  validarNitDigitos,
  validarNitDigitoVerificador,
  validarTelefono,
} from "./validacionCampos";
import type {
  ClienteRegistrado,
  UpdateCustomerResponse,
} from "./types";

interface CustomerEditFormProps {
  cliente: ClienteRegistrado;
  onCancel: () => void;
  onUpdated: (cliente: ClienteRegistrado) => void;
}

interface FormState {
  email: string;
  city: string;
  neighborhood: string;
  street: string;
  phone: string;
  nitDigits: string;
  nitVerificationDigit: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

/** El backend guarda el NIT como "digitos-dv". */
function separarNit(nit: string): { digits: string; verificationDigit: string } {
  const idx = nit.lastIndexOf("-");
  return {
    digits: nit.slice(0, idx),
    verificationDigit: nit.slice(idx + 1),
  };
}

function estadoInicial(cliente: ClienteRegistrado): FormState {
  const nit = cliente.nit ? separarNit(cliente.nit) : null;
  return {
    email: cliente.email,
    city: cliente.address.city,
    neighborhood: cliente.address.neighborhood,
    street: cliente.address.street,
    phone: cliente.phoneNumber.number,
    nitDigits: nit?.digits ?? "",
    nitVerificationDigit: nit?.verificationDigit ?? "",
  };
}

/** Espejo de las validaciones del backend para los campos editables. */
function validate(form: FormState): FieldErrors {
  return acumularErrores<keyof FormState>([
    ["email", () => validarEmail(form.email)],
    ["city", () => validarCiudad(form.city)],
    ["neighborhood", () => validarBarrio(form.neighborhood)],
    ["street", () => validarCalle(form.street)],
    ["phone", () => validarTelefono(form.phone)],
    ["nitDigits", () => validarNitDigitos(form.nitDigits)],
    [
      "nitVerificationDigit",
      () =>
        form.nitDigits
          ? validarNitDigitoVerificador(form.nitVerificationDigit)
          : undefined,
    ],
  ]);
}

function CustomerEditForm({ cliente, onCancel, onUpdated }: CustomerEditFormProps) {
  const [form, setForm] = useState<FormState>(() => estadoInicial(cliente));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);

  const set =
    (campo: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((f) => ({ ...f, [campo]: e.target.value }));
      setErrors((errs) => ({ ...errs, [campo]: undefined }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorGeneral(null);

    const fieldErrors = validate(form);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const payload: customerUpdate = {
        email: form.email.trim(),
        address: {
          city: form.city.trim(),
          neighborhood: form.neighborhood.trim(),
          street: form.street.trim(),
        },
        phoneNumber: {
          countryCode: cliente.phoneNumber.countryCode,
          number: form.phone,
        },
        nit:
          form.nitDigits && form.nitVerificationDigit
            ? {
                digits: form.nitDigits,
                verificationDigit: form.nitVerificationDigit,
              }
            : undefined,
      };

      const respuesta = (await updateCustomer(
        cliente.id,
        payload,
      )) as UpdateCustomerResponse;

      if (respuesta?.customer) {
        onUpdated(respuesta.customer);
      } else {
        setErrorGeneral(
          "El servidor respondió con un formato inesperado. Intenta nuevamente.",
        );
      }
    } catch (error) {
      setErrorGeneral(
        mensajeDeError(
          error,
          "No se pudieron guardar los cambios. Inténtalo de nuevo.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const err = (campo: keyof FormState) => errors[campo] as string | undefined;

  return (
    <form
      className="card card-pad form-panel"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formulario de edición de cliente"
    >
      <h2 className="section-label">Editar cliente</h2>

      {errorGeneral && (
        <div className="alert alert-error" role="alert">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
          </svg>
          <span>{errorGeneral}</span>
        </div>
      )}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="edit-name">Nombre completo</label>
          <input id="edit-name" type="text" value={cliente.name} disabled />
          <div className="hint">Dato no editable</div>
        </div>

        <div className="field">
          <label htmlFor="edit-identification">Identificación</label>
          <input
            id="edit-identification"
            type="text"
            value={cliente.identification}
            disabled
          />
          <div className="hint">Dato no editable</div>
        </div>

        <div className="field span-2">
          <label htmlFor="edit-email">Correo electrónico</label>
          <input
            id="edit-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
            className={err("email") ? "invalid" : ""}
            aria-invalid={!!err("email")}
          />
          <div className="error-msg">{err("email")}</div>
        </div>

        <div className="field">
          <label htmlFor="edit-phone">Celular</label>
          <input
            id="edit-phone"
            type="text"
            inputMode="numeric"
            value={form.phone}
            onChange={set("phone")}
            className={err("phone") ? "invalid" : ""}
            aria-invalid={!!err("phone")}
          />
          <div className="hint">
            10 dígitos · prefijo {cliente.phoneNumber.countryCode}
          </div>
          <div className="error-msg">{err("phone")}</div>
        </div>

        <div className="field">
          <label htmlFor="edit-city">Ciudad</label>
          <input
            id="edit-city"
            type="text"
            value={form.city}
            onChange={set("city")}
            className={err("city") ? "invalid" : ""}
            aria-invalid={!!err("city")}
          />
          <div className="error-msg">{err("city")}</div>
        </div>

        <div className="field">
          <label htmlFor="edit-neighborhood">Barrio</label>
          <input
            id="edit-neighborhood"
            type="text"
            value={form.neighborhood}
            onChange={set("neighborhood")}
            className={err("neighborhood") ? "invalid" : ""}
            aria-invalid={!!err("neighborhood")}
          />
          <div className="error-msg">{err("neighborhood")}</div>
        </div>

        <div className="field">
          <label htmlFor="edit-street">Dirección (calle)</label>
          <input
            id="edit-street"
            type="text"
            autoComplete="street-address"
            value={form.street}
            onChange={set("street")}
            className={err("street") ? "invalid" : ""}
            aria-invalid={!!err("street")}
          />
          <div className="error-msg">{err("street")}</div>
        </div>

        <div className="field">
          <label htmlFor="edit-nit">NIT (opcional)</label>
          <input
            id="edit-nit"
            type="text"
            inputMode="numeric"
            value={form.nitDigits}
            onChange={set("nitDigits")}
            className={err("nitDigits") ? "invalid" : ""}
            aria-invalid={!!err("nitDigits")}
          />
          <div className="hint">9 dígitos · vacío elimina el NIT</div>
          <div className="error-msg">{err("nitDigits")}</div>
        </div>

        <div className="field">
          <label htmlFor="edit-nit-dv">Dígito de verificación</label>
          <input
            id="edit-nit-dv"
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={form.nitVerificationDigit}
            onChange={set("nitVerificationDigit")}
            className={err("nitVerificationDigit") ? "invalid" : ""}
            aria-invalid={!!err("nitVerificationDigit")}
          />
          <div className="error-msg">{err("nitVerificationDigit")}</div>
        </div>
      </div>

      <div className="form-footer">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Guardando…" : "Guardar cambios"}
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default CustomerEditForm;
