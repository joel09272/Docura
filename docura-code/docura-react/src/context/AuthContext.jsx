import { createContext, useContext, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user")) || null; }
    catch { return null; }
  });

  const login = async (email, password) => {
    const { data } = await api.post("/login", { email, password });
    const currentUser = data.user || data;
    if (data.accessToken) localStorage.setItem("token", data.accessToken);
    localStorage.setItem("user", JSON.stringify(currentUser));
    setUser(currentUser);
    return currentUser;
  };

  const register = async ({ nombre, email, password, avatar }) => {
    const { data } = await api.post("/register", {
      nombre, email, password, avatar, rol: "cliente", activo: true
    });
    return data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const updateUser = (changes) => {
    const next = { ...user, ...changes };
    localStorage.setItem("user", JSON.stringify(next));
    setUser(next);
  };
  const value = useMemo(() => ({ user, login, register, logout, updateUser }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  return value;
}
