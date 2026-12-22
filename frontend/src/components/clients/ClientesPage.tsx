import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import ClientForm from "./ClientForm";
import { searchCustomers } from "../../services/customers";
import { mensajeDeError } from "./mensajesError";
import type { ClienteRegistrado, SearchCustomersResponse } from "./types";

interface ClientesPageProps {
  clientesSesion: ClienteRegistrado[];
  onRegistrarCliente: (cliente: ClienteRegistrado) => void;
}

type EstadoBusqueda =
  | "inactiva"
  | "cargando"
  | "con-resultados"
  | "sin-resultados"
  | "error";

function ClientesPage({ clientesSesion, onRegistrarCliente }: ClientesPageProps) {
  const [formVisible, setFormVisible] = useState(false);
  const [consulta, setConsulta] = useState("");
  const [estado, setEstado] = useState<EstadoBusqueda>("inactiva");
  const [resultados, setResultados] = useState<ClienteRegistrado[]>([]);
  const [consultaActiva, setConsultaActiva] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [ultimoRegistrado, setUltimoRegistrado] = useState<string | null>(null);

  const enBusqueda = estado !== "inactiva";
  const lista = enBusqueda ? resultados : clientesSesion;

  const buscar = async (texto: string) => {
    const q = texto.trim();
    if (!q) {
      limpiarBusqueda();
      return;
    }

    setEstado("cargando");
    setConsultaActiva(q);
    setMensajeError(null);
    try {
      const respuesta = (await searchCustomers(q)) as SearchCustomersResponse;
      const encontrados = respuesta?.customers ?? [];
      setResultados(encontrados);
      setEstado(
        encontrados.length > 0 ? "con-resultados" : "sin-resultados",
      );
    } catch (error) {
      setResultados([]);
      setMensajeError(
        mensajeDeError(
          error,
          "No se pudo realizar la búsqueda. Inténtalo de nuevo.",
        ),
      );
      setEstado("error");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void buscar(consulta);
  };

  const limpiarBusqueda = () => {
    setConsulta("");
    setConsultaActiva(null);
    setResultados([]);
    setMensajeError(null);
    setEstado("inactiva");
  };

  return (
    <>
      <header className="page-header">
        <div>
          <h1 className="page-title">Clientes</h1>
          <p className="page-subtitle">
            Consulta, busca y registra los clientes de tu negocio.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setFormVisible((v) => !v)}
        >
          {formVisible ? "Cerrar formulario" : "+ Nuevo cliente"}
        </button>
      </header>

      {ultimoRegistrado && (
        <div className="alert alert-success" role="status">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span>
            Cliente <strong>{ultimoRegistrado}</strong> registrado
            correctamente.
          </span>
        </div>
      )}

      {formVisible && (
        <ClientForm
          onCreated={(cliente) => {
            onRegistrarCliente(cliente);
            setUltimoRegistrado(cliente.name);
            setFormVisible(false);
          }}
        />
      )}

      <form className="toolbar" role="search" onSubmit={handleSubmit}>
        <div className="search-box">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="search"
            placeholder="Buscar por nombre o número de identificación…"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            aria-label="Buscar clientes por nombre o identificación"
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={estado === "cargando"}
        >
          {estado === "cargando" ? "Buscando…" : "Buscar"}
        </button>
        {enBusqueda && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={limpiarBusqueda}
          >
            Limpiar
          </button>
        )}
      </form>

      {estado === "cargando" && (
        <div className="card card-pad">
          <div className="search-loading" role="status">
            <span className="spinner" aria-hidden="true" />
            <span>Buscando clientes…</span>
          </div>
        </div>
      )}

      {estado === "error" && (
        <div className="card card-pad">
          <div className="alert alert-error" role="alert">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
            </svg>
            <span>{mensajeError ?? "No se pudo realizar la búsqueda."}</span>
          </div>
          <div className="search-error-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => void buscar(consultaActiva ?? consulta)}
            >
              Reintentar
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={limpiarBusqueda}
            >
              Limpiar búsqueda
            </button>
          </div>
        </div>
      )}

      {(estado === "inactiva" ||
        estado === "con-resultados" ||
        estado === "sin-resultados") && (
        <div className="card">
          {lista.length > 0 ? (
            <>
              <table className="client-table">
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Identificación</th>
                    <th>Contacto</th>
                    <th>Ciudad</th>
                    <th>NIT</th>
                  </tr>
                </thead>
                <tbody>
                  {lista.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <Link className="client-link" to={`/customers/${c.id}`}>
                          <div className="client-name">{c.name}</div>
                        </Link>
                        <div className="client-muted">{c.id}</div>
                      </td>
                      <td>{c.identification}</td>
                      <td>
                        <div>{c.email}</div>
                        <div className="client-muted">
                          +{c.phoneNumber.countryCode.replace("+", "")}{" "}
                          {c.phoneNumber.number}
                        </div>
                      </td>
                      <td>{c.address.city}</td>
                      <td>
                        {c.nit ? (
                          <span className="nit-chip">{c.nit}</span>
                        ) : (
                          <span className="client-muted">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="table-note">
                {enBusqueda
                  ? `Mostrando ${lista.length} ${
                      lista.length === 1 ? "resultado" : "resultados"
                    } para «${consultaActiva}»`
                  : `Mostrando ${lista.length} de ${clientesSesion.length} · registros de esta sesión`}
              </p>
            </>
          ) : enBusqueda ? (
            <div className="empty-state">
              <div className="empty-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </div>
              <h3>Ningún cliente encontrado</h3>
              <p>
                Ningún cliente coincide con «{consultaActiva}». Verifica el
                nombre o la identificación e intenta con otro criterio.
              </p>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ marginTop: 16 }}
                onClick={limpiarBusqueda}
              >
                Limpiar búsqueda
              </button>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                </svg>
              </div>
              <h3>Aún no hay clientes registrados</h3>
              <p>
                Registra tu primer cliente con el botón «Nuevo cliente». Los
                registros creados en esta sesión aparecerán en esta lista.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: 16 }}
                onClick={() => setFormVisible(true)}
              >
                + Nuevo cliente
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default ClientesPage;
