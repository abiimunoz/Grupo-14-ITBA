import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

function LoginPage() {
  const { currentUser, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.from?.pathname ?? "/";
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

    setError(null);
    setEnviando(true);

    try {
      await login(email, password);
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err.message || "Error");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="pagina">
      <h1>Iniciar sesión</h1>
      <p>Ingresá con tu correo para ver tu cuenta.</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-campo">
          <label htmlFor="login-email">Correo electrónico</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
            required
          />
        </div>

        <div className="auth-campo">
          <label htmlFor="login-password">Contraseña</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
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
          Iniciar sesión
        </button>
      </form>

      <p>
        ¿No tenés cuenta?{" "}
        <Link to="/registro" state={location.state} className="auth-enlace">
          Registrate
        </Link>
      </p>
    </section>
  );
}

export default LoginPage;
