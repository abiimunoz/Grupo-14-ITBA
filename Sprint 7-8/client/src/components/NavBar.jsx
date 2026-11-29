import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../pages/AuthPages.css";

function NavBar({ cantidadCarrito }) {
  const { currentUser, loading, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="header">
      <div className="logo">
        <NavLink to="/">
          <img src="/assets/img/logo.svg" alt="Hermanos Jota" />
        </NavLink>
      </div>

      <nav className="nav" aria-label="Navegación principal">
        <ul>
          <li>
            <NavLink to="/" end>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/productos">Productos</NavLink>
          </li>
          <li>
            <NavLink to="/contacto">Contacto</NavLink>
          </li>
          <li>
            <NavLink to="/admin/crear-producto">Nuevo producto</NavLink>
          </li>
          {!loading && !currentUser ? (
            <>
              <li>
                <NavLink to="/login">Iniciar sesión</NavLink>
              </li>
              <li>
                <NavLink to="/registro">Registrarse</NavLink>
              </li>
            </>
          ) : null}
          {!loading && currentUser ? (
            <>
              <li>
                <NavLink to="/perfil">Perfil</NavLink>
              </li>
              <li>
                <NavLink to="/mis-pedidos">Mis pedidos</NavLink>
              </li>
              <li>
                <span className="nav-saludo">
                  Hola, {currentUser.nombre || currentUser.username}
                </span>
              </li>
              <li>
                <button
                  type="button"
                  className="nav-cerrar-sesion"
                  onClick={handleLogout}
                >
                  Cerrar sesión
                </button>
              </li>
            </>
          ) : null}
        </ul>
      </nav>

      <div className="carrito">
        🛒
        <span className="contador-carrito">{cantidadCarrito}</span>
      </div>
    </header>
  );
}

export default NavBar;
