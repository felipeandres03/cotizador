import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/dashboard/Dashboard";
import ClientesPage from "./components/clients/ClientesPage";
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
  const [vista, setVista] = useState<ViewId>("dashboard");
  const [clientesSesion, setClientesSesion] = useState<ClienteRegistrado[]>([]);

  const registrarCliente = (cliente: ClienteRegistrado) => {
    setClientesSesion((prev) => [...prev, cliente]);
  };

  let contenido: React.ReactNode;

  switch (vista) {
    case "dashboard":
      contenido = (
        <Dashboard onNavegar={setVista} clientesSesion={clientesSesion.length} />
      );
      break;
    case "clientes":
      contenido = (
        <ClientesPage
          clientesSesion={clientesSesion}
          onRegistrarCliente={registrarCliente}
        />
      );
      break;
    default: {
      const modulo = MODULOS_PENDIENTES[vista];
      contenido = modulo ? (
        <PendingModule titulo={modulo.titulo} descripcion={modulo.descripcion} />
      ) : null;
    }
  }

  return (
    <div className="app-shell">
      <Sidebar vista={vista} onNavegar={setVista} />
      <div className="app-main">
        <main className="app-content" id="contenido">
          {contenido}
        </main>
      </div>
    </div>
  );
}

export default App;
