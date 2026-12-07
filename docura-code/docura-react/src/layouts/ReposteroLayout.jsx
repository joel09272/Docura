import { Outlet } from "react-router-dom";
import NavbarApp from "../components/NavbarApp";
import Sidebar from "../components/Sidebar";

const items = [
  { to: "/repostero", label: "Resumen", end: true },
  { to: "/repostero/pedidos", label: "Pedidos por preparar" },
  { to: "/repostero/inventario", label: "Consultar insumos" },
];

export default function ReposteroLayout() {
  return <>
    <NavbarApp />
    <div className="docura-workspace">
      <Sidebar items={items} />
      <main className="docura-content"><Outlet /></main>
    </div>
  </>;
}
