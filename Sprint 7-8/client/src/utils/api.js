export const API_URL = import.meta.env.VITE_API_URL;

// Headers para rutas protegidas: agrega el JWT con el esquema Bearer
export function headersConToken(token, extra = {}) {
  return {
    "Content-Type": "application/json",
    ...extra,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

// Mensaje legible según el status que devuelve el backend
export function mensajeErrorAuth(status) {
  if (status === 401) {
    return "Tenés que iniciar sesión para hacer esto.";
  }
  if (status === 403) {
    return "No tenés permisos de administrador o tu sesión expiró.";
  }
  return null;
}
