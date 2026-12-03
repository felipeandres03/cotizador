import { useState, type FormEvent } from "react";
import {
  createCustomer,
  type customer as CustomerPayload,
} from "../../services/customers";
import { mensajeDeError } from "./mensajesError";
import type { ClienteRegistrado, CreateCustomerResponse } from "./types";

interface ClientFormProps {
  onCreated: (cliente: ClienteRegistrado) => void;
}

interface FormState {
  name: string;
  email: string;
  identification: string;
  city: string;
  neighborhood: string;
  street: string;
  phone: string;
  nitDigits: string;
  nitVerificationDigit: string;
}

const INITIAL: FormState = {
  name: "",
  email: "",
  identification: "",
  city: "",
  neighborhood: "",
  street: "",
  phone: "",
  nitDigits: "",
  nitVerificationDigit: "",
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

/** Espejo de las validaciones del backend (domain/customer/*) para evitar envíos inútiles. */
function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!form.name.trim()) errors.name = "El nombre es obligatorio";
  else if (!/^[\p{L}\s]+$/u.test(form.name.trim()))
    errors.name = "Solo letras y espacios";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Correo electrónico inválido";

  if (!/^\d+$/.test(form.identification) || form.identification.length < 3 || form.identification.length > 10)
    errors.identification = "Solo dígitos, entre 3 y 10";

  if (!/^[\p{L}\s]+$/u.test(form.city.trim())) errors.city = "Solo letras y espacios";
  if (!/^[\p{L}\d\s]+$/u.test(form.neighborhood.trim()))
    errors.neighborhood = "Letras, números y espacios";
  if (!/^[\p{L}\d\s#.,-]+$/u.test(form.street.trim()))
    errors.street = "Caracteres no permitidos en la calle";

  if (!/^\d{10}$/.test(form.phone)) errors.phone = "Debe tener 10 dígitos";

  if (form.nitDigits) {
    if (!/^\d{9}$/.test(form.nitDigits))
      errors.nitDigits = "El NIT debe tener 9 dígitos";
    if (!/^\d$/.test(form.nitVerificationDigit))
      errors.nitVerificationDigit = "Un dígito";
  }

  return errors;
}

function ClientForm({ onCreated }: ClientFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);

  const set = (campo: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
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
      const payload: CustomerPayload = {
        name: form.name.trim(),
        email: form.email.trim(),
        identification: form.identification,
        address: {
          city: form.city.trim(),
          neighborhood: form.neighborhood.trim(),
          street: form.street.trim(),
        },
        phoneNumber: {
          countryCode: "+57",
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

      const respuesta = (await createCustomer(payload)) as CreateCustomerResponse;

      if (respuesta?.customer) {
        onCreated(respuesta.customer);
        setForm(INITIAL);
        setErrors({});
      } else {
        setErrorGeneral(
          "El servidor respondió con un formato inesperado. Intenta nuevamente.",
        );
      }
    } catch (error) {
      setErrorGeneral(
        mensajeDeError(
          error,
          "No se pudo registrar el cliente. Inténtalo de nuevo.",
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
      aria-label="Formulario de registro de cliente"
    >
      <h2 className="section-label">Nuevo cliente</h2>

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
          <label htmlFor="cli-name">Nombre completo</label>
          <input
            id="cli-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={set("name")}
            className={err("name") ? "invalid" : ""}
            aria-invalid={!!err("name")}
          />
          <div className="error-msg">{err("name")}</div>
        </div>

        <div className="field">
          <label htmlFor="cli-email">Correo electrónico</label>
          <input
            id="cli-email"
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
          <label htmlFor="cli-id">Identificación</label>
          <input
            id="cli-id"
            type="text"
            inputMode="numeric"
            value={form.identification}
            onChange={set("identification")}
            className={err("identification") ? "invalid" : ""}
            aria-invalid={!!err("identification")}
          />
          <div className="error-msg">{err("identification")}</div>
        </div>

        <div className="field">
          <label htmlFor="cli-phone">Celular</label>
          <input
            id="cli-phone"
            type="text"
            inputMode="numeric"
            value={form.phone}
            onChange={set("phone")}
            className={err("phone") ? "invalid" : ""}
            aria-invalid={!!err("phone")}
          />
          <div className="hint">10 dígitos · prefijo +57 fijo</div>
          <div className="error-msg">{err("phone")}</div>
        </div>

        <div className="field">
          <label htmlFor="cli-city">Ciudad</label>
          <input
            id="cli-city"
            type="text"
            value={form.city}
            onChange={set("city")}
            className={err("city") ? "invalid" : ""}
            aria-invalid={!!err("city")}
          />
          <div className="error-msg">{err("city")}</div>
        </div>

        <div className="field">
          <label htmlFor="cli-neighborhood">Barrio</label>
          <input
            id="cli-neighborhood"
            type="text"
            value={form.neighborhood}
            onChange={set("neighborhood")}
            className={err("neighborhood") ? "invalid" : ""}
            aria-invalid={!!err("neighborhood")}
          />
          <div className="error-msg">{err("neighborhood")}</div>
        </div>

        <div className="field span-2">
          <label htmlFor="cli-street">Dirección (calle)</label>
          <input
            id="cli-street"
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
          <label htmlFor="cli-nit">NIT (opcional)</label>
          <input
            id="cli-nit"
            type="text"
            inputMode="numeric"
            value={form.nitDigits}
            onChange={set("nitDigits")}
            className={err("nitDigits") ? "invalid" : ""}
            aria-invalid={!!err("nitDigits")}
          />
          <div className="hint">9 dígitos</div>
          <div className="error-msg">{err("nitDigits")}</div>
        </div>

        <div className="field">
          <label htmlFor="cli-nit-dv">Dígito de verificación</label>
          <input
            id="cli-nit-dv"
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
          {submitting ? "Registrando…" : "Registrar cliente"}
        </button>
      </div>
    </form>
  );
}

export default ClientForm;
