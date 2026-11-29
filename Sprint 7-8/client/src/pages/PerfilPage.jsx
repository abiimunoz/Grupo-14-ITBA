import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../utils/api";
import "./AuthPages.css";
import "./CuentaPages.css";

function PerfilPage() {
  const { token } = useAuth();
  const [perfil, setPerfil] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelado = false;

    const cargarPerfil = async () => {
      setCargando(true);
      setError(null);

      try {
        const respuesta = await fetch(`${API_URL}/api/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (respuesta.status === 401 || respuesta.status === 403) {
          throw new Error("Tu sesión expiró. Cerrá sesión e ingresá de nuevo.");
        }

        if (!respuesta.ok) {
          throw new Error(
            "No pudimos cargar tu perfil. Intentá de nuevo en unos minutos.",
          );
        }

        const data = await respuesta.json();

        if (!cancelado) {
          setPerfil(data);
        }
      } catch (err) {
        console.error("Error al cargar el perfil:", err);

        if (!cancelado) {
          setError(
            err instanceof TypeError
              ? "No pudimos conectarnos con el servidor. Intentá de nuevo en unos minutos."
              : err.message,
          );
        }
      } finally {
        if (!cancelado) {
          setCargando(false);
        }
      }
    };

    cargarPerfil();

    return () => {
      cancelado = true;
    };
  }, [token]);

  if (cargando) {
    return (
      <section className="pagina">
        <p role="status">Cargando perfil...</p>
      </section>
    );
  }

  if (error || !perfil) {
    return (
      <section className="pagina">
        <h1>Mi perfil</h1>
        <p className="auth-error" role="alert">
          {error ?? "No pudimos cargar tu perfil."}
        </p>
      </section>
    );
  }

  const fechaAlta = perfil.createdAt
    ? new Date(perfil.createdAt).toLocaleDateString("es-AR")
    : null;

  return (
    <section className="pagina">
      <h1>Mi perfil</h1>

      <dl className="perfil-datos">
        <dt>Nombre</dt>
        <dd>{perfil.nombre || "—"}</dd>

        <dt>Usuario</dt>
        <dd>{perfil.username}</dd>

        <dt>Correo electrónico</dt>
        <dd>{perfil.email}</dd>

        <dt>Rol</dt>
        <dd>{perfil.rol}</dd>

        {fechaAlta ? (
          <>
            <dt>Cliente desde</dt>
            <dd>{fechaAlta}</dd>
          </>
        ) : null}
      </dl>
    </section>
  );
}

export default PerfilPage;
