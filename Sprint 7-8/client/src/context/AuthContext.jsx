import { createContext, useContext, useEffect, useState } from "react";
import { API_URL } from "../utils/api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("authToken"));
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(() =>
    Boolean(localStorage.getItem("authToken")),
  );

  useEffect(() => {
    if (!token) {
      return;
    }

    let cancelado = false;

    const cargarPerfil = async () => {
      try {
        const respuesta = await fetch(`${API_URL}/api/auth/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!respuesta.ok) {
          throw new Error(`El servidor respondió ${respuesta.status}`);
        }

        const data = await respuesta.json();

        if (!cancelado) {
          setCurrentUser(data);
        }
      } catch {
        localStorage.removeItem("authToken");

        if (!cancelado) {
          setCurrentUser(null);
          setToken(null);
        }
      } finally {
        if (!cancelado) {
          setLoading(false);
        }
      }
    };

    cargarPerfil();

    return () => {
      cancelado = true;
    };
  }, []);

  const login = async (email, password) => {
    const respuesta = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(data.message || "Error");
    }

    localStorage.setItem("authToken", data.token);
    setToken(data.token);
    setCurrentUser(data.user);
  };

  const register = async ({ username, nombre, email, password }) => {
    const respuesta = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, nombre, email, password }),
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(data.message || "Error");
    }

    localStorage.setItem("authToken", data.token);
    setToken(data.token);
    setCurrentUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    setToken(null);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, token, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
