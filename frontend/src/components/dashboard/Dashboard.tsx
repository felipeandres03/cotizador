import type { ViewId } from "../../App";

interface DashboardProps {
  onNavegar: (vista: ViewId) => void;
  clientesSesion: number;
}

function Dashboard({ onNavegar, clientesSesion }: DashboardProps) {
  return (
    <>
      <section className="welcome">
        <h1>Bienvenido a Cotizador</h1>
        <p>
          Tu panel comercial para gestionar clientes, cotizaciones y pedidos.
          Comienza registrando un cliente o explora los módulos disponibles.
        </p>
      </section>

      <section aria-label="Indicadores comerciales">
        <h2 className="section-label">Indicadores comerciales</h2>
        <div className="kpi-grid">
          <article className="kpi-card">
            <div className="kpi-top">
              <span className="kpi-label">Clientes registrados</span>
              <span className="kpi-icon">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                </svg>
              </span>
            </div>
            <div className="kpi-value">
              {clientesSesion > 0 ? clientesSesion : "—"}
            </div>
            <p className="kpi-note">
              {clientesSesion > 0
                ? "Registrados en esta sesión"
                : "Requiere consultar el backend"}
            </p>
          </article>

          <article className="kpi-card">
            <div className="kpi-top">
              <span className="kpi-label">Cotizaciones emitidas</span>
              <span className="kpi-icon">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6" />
                </svg>
              </span>
            </div>
            <div className="kpi-value">—</div>
            <p className="kpi-note">Módulo pendiente</p>
          </article>

          <article className="kpi-card">
            <div className="kpi-top">
              <span className="kpi-label">Pedidos activos</span>
              <span className="kpi-icon">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0" />
                </svg>
              </span>
            </div>
            <div className="kpi-value">—</div>
            <p className="kpi-note">Módulo pendiente</p>
          </article>
        </div>
      </section>

      <div className="dash-grid">
        <section className="card card-pad" aria-label="Actividad reciente">
          <h2 className="section-label">Actividad reciente</h2>
          <div className="empty-state" style={{ padding: "26px 12px" }}>
            <div className="empty-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 8v4l3 3M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
              </svg>
            </div>
            <h3>Sin actividad registrada</h3>
            <p>
              Las acciones que realices en la aplicación aparecerán aquí. El
              registro de clientes se refleja en este panel.
            </p>
          </div>
        </section>

        <section className="card card-pad" aria-label="Accesos rápidos">
          <h2 className="section-label">Accesos rápidos</h2>
          <div className="quick-grid">
            <button
              type="button"
              className="quick-action"
              onClick={() => onNavegar("clientes")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Registrar cliente
            </button>
            <button type="button" className="quick-action" disabled>
              Nueva cotización
            </button>
            <button type="button" className="quick-action" disabled>
              Agregar producto
            </button>
            <button type="button" className="quick-action" disabled>
              Registrar pedido
            </button>
          </div>
        </section>
      </div>
    </>
  );
}

export default Dashboard;
