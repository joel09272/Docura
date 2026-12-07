import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AdminLayout from "./layouts/AdminLayout";
import ReposteroLayout from "./layouts/ReposteroLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Productos from "./pages/admin/Productos";
import ReposteroDashboard from "./pages/repostero/ReposteroDashboard";
import Pedidos from "./pages/repostero/Pedidos";
import Crud from "./components/Crud";
import Inventario from "./pages/Inventario";
import Equilibrio from "./pages/admin/Equilibrio";
import Catalogo from "./pages/Catalogo";
import Receta from "./pages/admin/Receta";
import Perfil from "./pages/Perfil";
import "./App.css";
import "./styles/main.css";
import Nosotros from "./pages/Nosotros";
import Contacto from "./pages/Contacto";

function AppRoutes() {
  return <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/registro" element={<Register />} />
    <Route path="/nosotros" element={<Nosotros />} />
    <Route path="/contacto" element={<Contacto />} />
    <Route path="/productos" element={<Catalogo />} />
    <Route element={<ProtectedRoute />}><Route path="/perfil" element={<Perfil />} /></Route>
    <Route element={<ProtectedRoute roles={["admin"]} />}>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="productos" element={<Productos />} />
        <Route path="clientes" element={<Crud key="clientes" path="clientes" title="Clientes" fields={[["nombre", "Nombre"], ["telefono", "Teléfono"], ["correo", "Correo", "email"]]} />} />
        <Route path="empleados" element={<Crud key="empleados" path="empleados" title="Empleados" fields={[["nombre", "Nombre"], ["cargo", "Cargo"], ["turno", "Turno"]]} />} />
        <Route path="proveedores" element={<Crud key="proveedores" path="proveedores" title="Proveedores" fields={[["empresa", "Empresa"], ["contacto", "Contacto"], ["telefono", "Teléfono"]]} />} />
        <Route path="inventario" element={<><Crud key="inventario" path="inventario" title="Insumos" fields={[["nombre", "Nombre"], ["unidad", "Unidad"], ["stockActual", "Stock", "number"], ["stockMinimo", "Mínimo", "number"], ["costoUnitario", "Costo unitario", "number"]]} /><Inventario /></>} />
        <Route path="equilibrio" element={<><Crud key="costosFijos" path="costosFijos" title="Costos fijos" fields={[["concepto", "Concepto"], ["montoMensual", "Monto mensual", "number"], ["periodo", "Periodo", "month"]]} /><Equilibrio /></>} />
        <Route path="pedidos" element={<Pedidos />} />
        <Route path="productos/:id/receta" element={<Receta />} />
        <Route path="metodosPago" element={<Crud key="metodosPago" path="metodosPago" title="Métodos de pago" fields={[["nombre", "Nombre"], ["descripcion", "Descripción"]]} />} />
        <Route path="descuentos" element={<Crud key="descuentos" path="descuentos" title="Descuentos" fields={[["nombre", "Nombre"], ["codigo", "Código"], ["porcentaje", "Porcentaje", "number"]]} />} />
        <Route path="mensajes" element={<Crud key="mensajes" path="mensajes" title="Mensajes de contacto" fields={[["nombre", "Nombre"], ["correo", "Correo", "email"], ["asunto", "Asunto"], ["mensaje", "Mensaje"]]} />} />
      </Route>
    </Route>
    <Route element={<ProtectedRoute roles={["repostero"]} />}>
      <Route path="/repostero" element={<ReposteroLayout />}>
        <Route index element={<ReposteroDashboard />} />
        <Route path="pedidos" element={<Pedidos />} />
        <Route path="inventario" element={<Inventario />} />
      </Route>
    </Route>
    <Route element={<ProtectedRoute roles={["cliente"]} />}>
      <Route path="/cliente" element={<Catalogo />} />
    </Route>
    <Route path="/sin-acceso" element={<div className="container py-5"><h1 className="h3">No tienes permisos para esta sección.</h1></div>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}

export default function App() {
  return <AuthProvider><BrowserRouter><AppRoutes /></BrowserRouter></AuthProvider>;
}
