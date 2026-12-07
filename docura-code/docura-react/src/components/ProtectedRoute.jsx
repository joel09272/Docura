import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ roles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(String(user.rol || "").toLowerCase())) {
    return <Navigate to="/sin-acceso" replace />;
  }
  return <Outlet />;
}
