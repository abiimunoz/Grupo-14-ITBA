import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "../pages/AuthPages.css";

function NavBar() {
  const { currentUser, loading, logout } = useAuth();
  const { totalItems } = useCart();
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
          {!loading && currentUser?.rol === "admin" ? (
            <li>
              <NavLink to="/admin/crear-producto">Nuevo producto</NavLink>
            </li>
          ) : null}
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

      <NavLink
        to="/carrito"
        className="carrito"
        aria-label={`Ver carrito (${totalItems} productos)`}
      >
        🛒
        <span className="contador-carrito">{totalItems}</span>
      </NavLink>
    </header>
  );
}

export default NavBar;
