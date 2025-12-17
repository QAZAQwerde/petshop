import { createContext, useContext, useEffect, useState } from "react";
import * as api from "../api";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("currentUser");
    if (saved) setUser(JSON.parse(saved));
    setLoading(false);
  }, []);

  const register = async (data) => {
    try {
      const user = await api.register(data);
      localStorage.setItem("currentUser", JSON.stringify(user));
      setUser(user);
      return true;
    } catch (e) {
      alert(e.message);
      return false;
    }
  };

  const login = async (phone, password) => {
    try {
      const user = await api.login({ phone, password });
      localStorage.setItem("currentUser", JSON.stringify(user));
      setUser(user);
      return true;
    } catch (e) {
      alert(e.message);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  if (loading) return null;

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
