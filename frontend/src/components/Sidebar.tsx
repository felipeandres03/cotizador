import { useLocation, useNavigate } from "react-router-dom";

interface NavItem {
  path: string;
  label: string;
  pendiente?: boolean;
  icono: React.ReactNode;
}

const Icon = ({ d }: { d: string }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const NAV_ITEMS: NavItem[] = [
  {
    path: "/",
    label: "Dashboard",
    icono: (
      <Icon d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
    ),
  },
  {
    path: "/customers",
    label: "Clientes",
    icono: (
      <Icon d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    ),
  },
  {
    path: "/cotizaciones",
    label: "Cotizaciones",
    pendiente: true,
    icono: (
      <Icon d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 13h6M9 17h6" />
    ),
  },
  {
    path: "/productos",
    label: "Productos y servicios",
    pendiente: true,
    icono: <Icon d="M21 8l-9-5-9 5v8l9 5 9-5zM3.3 7.9L12 12.8l8.7-4.9M12 22.1V12.8" />,
  },
  {
    path: "/pedidos",
    label: "Pedidos",
    pendiente: true,
    icono: <Icon d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0" />,
  },
  {
    path: "/configuracion",
    label: "Configuración",
    pendiente: true,
    icono: (
      <Icon d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.9 2.9l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.9-2.9l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.9-2.9l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h.1a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.9 2.9l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    ),
  },
];

function Sidebar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const estaActivo = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">C</div>
        <div>
          <div className="brand-name">Cotizador</div>
          <div className="brand-tagline">Gestión comercial</div>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Navegación principal">
        {NAV_ITEMS.map((item) => {
          const activo = estaActivo(item.path);
          return (
            <button
              key={item.path}
              type="button"
              className={`nav-item${activo ? " active" : ""}`}
              onClick={() => navigate(item.path)}
              aria-current={activo ? "page" : undefined}
            >
              {item.icono}
              <span>{item.label}</span>
              {item.pendiente && <span className="nav-badge">Pronto</span>}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">Cotizador · v0.1</div>
    </aside>
  );
}

export default Sidebar;
