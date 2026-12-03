interface PendingModuleProps {
  titulo: string;
  descripcion: string;
}

function PendingModule({ titulo, descripcion }: PendingModuleProps) {
  return (
    <>
      <header className="page-header">
        <div>
          <span className="pending-badge">Módulo pendiente</span>
          <h1 className="page-title">{titulo}</h1>
          <p className="page-subtitle">{descripcion}</p>
        </div>
      </header>

      <div className="card">
        <div className="empty-state">
          <div className="empty-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 6v6l4 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
            </svg>
          </div>
          <h3>En construcción</h3>
          <p>
            Este módulo todavía no está implementado. Definiremos su
            funcionalidad junto con el resto del sistema.
          </p>
        </div>
      </div>
    </>
  );
}

export default PendingModule;
