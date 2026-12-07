import { Outlet } from "react-router-dom";
import NavbarApp from "../components/NavbarApp";
import Sidebar from "../components/Sidebar";

const items = [
  { to: "/admin", label: "Inicio", end: true },
  { to: "/admin/clientes", label: "Clientes" },
  { to: "/admin/productos", label: "Productos" },
  { to: "/admin/pedidos", label: "Pedidos" },
  { to: "/admin/inventario", label: "Inventario" },
  { to: "/admin/proveedores", label: "Proveedores" },
  { to: "/admin/empleados", label: "Empleados" },
  { to: "/admin/equilibrio", label: "Punto de equilibrio" },
  { to: "/admin/metodosPago", label: "Métodos de pago" },
  { to: "/admin/descuentos", label: "Descuentos" },
  { to: "/admin/mensajes", label: "Mensajes" },
];

export default function AdminLayout() {
  return <>
    <NavbarApp />
    <div className="docura-workspace">
      <Sidebar items={items} />
      <main className="docura-content"><Outlet /></main>
    </div>
  </>;
}
