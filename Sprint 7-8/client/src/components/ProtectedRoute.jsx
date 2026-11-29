import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, soloAdmin = false }) {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  // Mientras se valida el token guardado no redirigimos todavía
  if (loading) {
    return (
      <section className="pagina">
        <p role="status">Verificando sesión...</p>
      </section>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (soloAdmin && currentUser.rol !== "admin") {
    return (
      <section className="pagina">
        <h1>Acceso restringido</h1>
        <p className="form-error" role="alert">
          Esta sección es solo para administradores.
        </p>
      </section>
    );
  }

  return children;
}

export default ProtectedRoute;
