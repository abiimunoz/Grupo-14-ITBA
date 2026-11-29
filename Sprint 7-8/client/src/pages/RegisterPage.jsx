import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

function RegisterPage() {
  const { currentUser, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.from?.pathname ?? "/";
  const [username, setUsername] = useState("");
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  if (currentUser) {
    return <Navigate to={destino} replace />;
  }

  const handleSubmit = async (evento) => {
    evento.preventDefault();

    if (enviando) {
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setError(null);
    setEnviando(true);

    try {
      await register({ username, nombre, email, password });
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err.message || "Error");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="pagina">
      <h1>Crear cuenta</h1>
      <p>Registrate para comprar y ver tus pedidos.</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-campo">
          <label htmlFor="registro-username">Usuario</label>
          <input
            id="registro-username"
            name="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(evento) => setUsername(evento.target.value)}
            required
          />
        </div>

        <div className="auth-campo">
          <label htmlFor="registro-nombre">Nombre</label>
          <input
            id="registro-nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
            required
          />
        </div>

        <div className="auth-campo">
          <label htmlFor="registro-email">Correo electrónico</label>
          <input
            id="registro-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
            required
          />
        </div>

        <div className="auth-campo">
          <label htmlFor="registro-password">Contraseña</label>
          <input
            id="registro-password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(evento) => setPassword(evento.target.value)}
            required
          />
        </div>

        {error ? (
          <p className="auth-error" role="alert">
            {error}
          </p>
        ) : null}

        {enviando ? (
          <p className="auth-espera" role="status">
            Conectando con el servidor... puede tardar unos segundos
          </p>
        ) : null}

        <button type="submit" className="btn-carrito" disabled={enviando}>
          Registrarse
        </button>
      </form>

      <p>
        ¿Ya tenés cuenta?{" "}
        <Link to="/login" state={location.state} className="auth-enlace">
          Iniciá sesión
        </Link>
      </p>
    </section>
  );
}

export default RegisterPage;
