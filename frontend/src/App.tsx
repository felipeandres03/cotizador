import { useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/dashboard/Dashboard";
import ClientesPage from "./components/clients/ClientesPage";
import CustomerDetailPage from "./components/clients/CustomerDetailPage";
import PendingModule from "./components/PendingModule";
import type { ClienteRegistrado } from "./components/clients/types";
import "./App.css";

export type ViewId =
  | "dashboard"
  | "clientes"
  | "cotizaciones"
  | "productos"
  | "pedidos"
  | "configuracion";

const RUTAS: Record<ViewId, string> = {
  dashboard: "/",
  clientes: "/customers",
  cotizaciones: "/cotizaciones",
  productos: "/productos",
  pedidos: "/pedidos",
  configuracion: "/configuracion",
};

const MODULOS_PENDIENTES: Record<string, { titulo: string; descripcion: string }> = {
  cotizaciones: {
    titulo: "Cotizaciones",
    descripcion: "Creación y seguimiento de cotizaciones para tus clientes.",
  },
  productos: {
    titulo: "Productos y servicios",
    descripcion: "Catálogo de productos y servicios disponibles para cotizar.",
  },
  pedidos: {
    titulo: "Pedidos",
    descripcion: "Conversión de cotizaciones en pedidos y su seguimiento.",
  },
  configuracion: {
    titulo: "Configuración",
    descripcion: "Preferencias generales de la aplicación.",
  },
};

function App() {
  const navigate = useNavigate();
  const [clientesSesion, setClientesSesion] = useState<ClienteRegistrado[]>([]);

  const registrarCliente = (cliente: ClienteRegistrado) => {
    setClientesSesion((prev) => [...prev, cliente]);
  };

  const actualizarCliente = (cliente: ClienteRegistrado) => {
    setClientesSesion((prev) =>
      prev.map((c) => (c.id === cliente.id ? cliente : c)),
    );
  };

  const navegar = (vista: ViewId) => navigate(RUTAS[vista]);

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <main className="app-content" id="contenido">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  onNavegar={navegar}
                  clientesSesion={clientesSesion.length}
                />
              }
            />
            <Route
              path="/customers"
              element={
                <ClientesPage
                  clientesSesion={clientesSesion}
                  onRegistrarCliente={registrarCliente}
                />
              }
            />
            <Route
              path="/customers/:id"
              element={
                <CustomerDetailPage onActualizarCliente={actualizarCliente} />
              }
            />
            {Object.entries(MODULOS_PENDIENTES).map(([path, modulo]) => (
              <Route
                key={path}
                path={`/${path}`}
                element={
                  <PendingModule
                    titulo={modulo.titulo}
                    descripcion={modulo.descripcion}
                  />
                }
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
