import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getCustomerById } from "../../services/customers";
import { ApiError } from "../../services/apiError";
import { mensajeDeError } from "./mensajesError";
import CustomerEditForm from "./CustomerEditForm";
import type { ClienteRegistrado, GetCustomerByIdResponse } from "./types";

type Estado = "cargando" | "ok" | "no-encontrado" | "error";

interface CustomerDetailPageProps {
  /** Sincroniza el cliente actualizado con el listado que vive en App. */
  onActualizarCliente: (cliente: ClienteRegistrado) => void;
}

function inicialesDe(nombre: string): string {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0))
    .join("")
    .toUpperCase();
}

function InfoItem({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="info-item">
      <dt>{etiqueta}</dt>
      <dd>{valor}</dd>
    </div>
  );
}

function CustomerDetailPage({ onActualizarCliente }: CustomerDetailPageProps) {
  const { id } = useParams<{ id: string }>();
  const [cliente, setCliente] = useState<ClienteRegistrado | null>(null);
  const [estado, setEstado] = useState<Estado>("cargando");
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [intento, setIntento] = useState(0);
  const [editando, setEditando] = useState(false);
  const [guardado, setGuardado] = useState(false);

  useEffect(() => {
    if (!id) return;

    let cancelado = false;

    (async () => {
      try {
        const respuesta = (await getCustomerById(id)) as GetCustomerByIdResponse;
        if (cancelado) return;
        if (respuesta?.customer) {
          setCliente(respuesta.customer);
          setEstado("ok");
        } else {
          setCliente(null);
          setEstado("error");
          setMensajeError(
            "El servidor respondió con un formato inesperado. Intenta nuevamente.",
          );
        }
      } catch (error) {
        if (cancelado) return;
        if (error instanceof ApiError && error.status === 404) {
          setCliente(null);
          setEstado("no-encontrado");
        } else {
          setCliente(null);
          setEstado("error");
          setMensajeError(
            mensajeDeError(
              error,
              "No se pudo cargar el cliente. Inténtalo de nuevo.",
            ),
          );
        }
      }
    })();

    return () => {
      cancelado = true;
    };
  }, [id, intento]);

  const reintentar = () => {
    setEstado("cargando");
    setMensajeError(null);
    setIntento((n) => n + 1);
  };

  if (!id) {
    return (
      <div className="card card-pad">
        <div className="alert alert-error" role="alert">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
          </svg>
          <span>Identificador de cliente no válido.</span>
        </div>
        <div className="search-error-actions">
          <Link className="btn btn-ghost" to="/customers">
            Volver al listado
          </Link>
        </div>
      </div>
    );
  }

  if (estado === "cargando") {
    return (
      <div className="card card-pad">
        <div className="search-loading" role="status">
          <span className="spinner" aria-hidden="true" />
          <span>Cargando cliente…</span>
        </div>
      </div>
    );
  }

  if (estado === "no-encontrado") {
    return (
      <>
        <header className="page-header">
          <div>
            <h1 className="page-title">Cliente</h1>
            <p className="page-subtitle">Ficha técnica del cliente</p>
          </div>
        </header>
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 8v4M12 16h.01" />
              </svg>
            </div>
            <h3>Cliente no encontrado</h3>
            <p>
              No existe ningún cliente con el identificador «{id}». Puede que
              haya sido eliminado o que el enlace no sea correcto.
            </p>
            <Link
              className="btn btn-primary"
              style={{ marginTop: 16 }}
              to="/customers"
            >
              Volver al listado
            </Link>
          </div>
        </div>
      </>
    );
  }

  if (estado === "error" || !cliente) {
    return (
      <>
        <header className="page-header">
          <div>
            <h1 className="page-title">Cliente</h1>
            <p className="page-subtitle">Ficha técnica del cliente</p>
          </div>
        </header>
        <div className="card card-pad">
          <div className="alert alert-error" role="alert">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
            </svg>
            <span>{mensajeError ?? "No se pudo cargar el cliente."}</span>
          </div>
          <div className="search-error-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={reintentar}
            >
              Reintentar
            </button>
            <Link className="btn btn-ghost" to="/customers">
              Volver al listado
            </Link>
          </div>
        </div>
      </>
    );
  }

  const telefono = `+${cliente.phoneNumber.countryCode.replace("+", "")} ${cliente.phoneNumber.number}`;
  const direccion = `${cliente.address.street}, ${cliente.address.neighborhood}, ${cliente.address.city}`;

  return (
    <>
      <header className="detail-header">
        <div className="detail-identity">
          <div className="avatar" aria-hidden="true">
            {inicialesDe(cliente.name)}
          </div>
          <div>
            <h1 className="page-title">{cliente.name}</h1>
            <p className="page-subtitle">{cliente.id}</p>
          </div>
        </div>
        <div className="detail-actions">
          <Link className="btn btn-ghost" to="/customers">
            ← Volver al listado
          </Link>
          <button
            type="button"
            className="btn btn-primary"
            disabled={editando}
            onClick={() => {
              setEditando(true);
              setGuardado(false);
            }}
          >
            Editar
          </button>
        </div>
      </header>

      {guardado && !editando && (
        <div className="alert alert-success" role="status">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span>Cliente actualizado correctamente.</span>
        </div>
      )}

      {editando ? (
        <CustomerEditForm
          cliente={cliente}
          onCancel={() => setEditando(false)}
          onUpdated={(actualizado) => {
            setCliente(actualizado);
            onActualizarCliente(actualizado);
            setEditando(false);
            setGuardado(true);
          }}
        />
      ) : (
        <>
          <div className="detail-grid">
        <section className="card card-pad" aria-label="Información de contacto">
          <h2 className="section-label">Información de contacto</h2>
          <dl className="info-grid">
            <InfoItem etiqueta="Identificación" valor={cliente.identification} />
            <InfoItem etiqueta="Correo electrónico" valor={cliente.email} />
            <InfoItem etiqueta="Teléfono" valor={telefono} />
            <InfoItem etiqueta="Dirección" valor={direccion} />
          </dl>
        </section>

        <section
          className="card card-pad"
          aria-label="Información personal y comercial"
        >
          <h2 className="section-label">Información personal y comercial</h2>
          <div className="subsection">
            <h3 className="subsection-label">Personal</h3>
            <dl className="info-grid">
              <InfoItem etiqueta="Nombre completo" valor={cliente.name} />
            </dl>
          </div>
          <div className="subsection">
            <h3 className="subsection-label">Comercial</h3>
            <dl className="info-grid">
              <InfoItem
                etiqueta="NIT"
                valor={cliente.nit ?? "Sin NIT registrado"}
              />
            </dl>
          </div>
        </section>
      </div>

      <section className="card card-pad" aria-label="Cotizaciones y facturas">
        <h2 className="section-label">Cotizaciones y facturas</h2>
        <div className="empty-state" style={{ padding: "26px 12px" }}>
          <div className="empty-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 13h6M9 17h6" />
            </svg>
          </div>
          <h3>Sin documentos asociados</h3>
          <p>
            Todavía no existen cotizaciones ni facturas para este cliente.
            Aparecerán aquí cuando se emitan los primeros documentos.
          </p>
        </div>
      </section>
        </>
      )}
    </>
  );
}

export default CustomerDetailPage;
