import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../utils/api";
import "./AuthPages.css";
import "./CuentaPages.css";

const formatearPrecio = (valor) => Number(valor).toLocaleString("es-AR");

function MisPedidosPage() {
  const { token } = useAuth();
  const location = useLocation();
  const pedidoCreado = location.state?.pedidoCreado;
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelado = false;

    const cargarPedidos = async () => {
      setCargando(true);
      setError(null);

      try {
        const respuesta = await fetch(`${API_URL}/api/pedidos/mis-pedidos`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (respuesta.status === 401 || respuesta.status === 403) {
          throw new Error("Tu sesión expiró. Cerrá sesión e ingresá de nuevo.");
        }

        if (!respuesta.ok) {
          throw new Error(
            "No pudimos obtener tus pedidos. Intentá de nuevo en unos minutos.",
          );
        }

        const data = await respuesta.json();

        if (!Array.isArray(data)) {
          throw new Error("La respuesta del servidor no es válida.");
        }

        if (!cancelado) {
          setPedidos(data);
        }
      } catch (err) {
        console.error("Error al cargar los pedidos:", err);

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

    cargarPedidos();

    return () => {
      cancelado = true;
    };
  }, [token]);

  return (
    <section className="pagina">
      <h1>Mis pedidos</h1>

      {pedidoCreado ? (
        <p className="cuenta-exito" role="status">
          ¡Pedido registrado con éxito!
        </p>
      ) : null}

      {cargando ? <p role="status">Cargando pedidos...</p> : null}

      {!cargando && error ? (
        <p className="auth-error" role="alert">
          {error}
        </p>
      ) : null}

      {!cargando && !error && pedidos.length === 0 ? (
        <p>
          Todavía no hiciste pedidos.{" "}
          <Link to="/productos" className="auth-enlace">
            Ver productos
          </Link>
        </p>
      ) : null}

      {!cargando && !error && pedidos.length > 0 ? (
        <ul className="pedidos-lista">
          {pedidos.map((pedido) => (
            <li key={pedido._id} className="pedido">
              <div className="pedido__encabezado">
                <span>
                  {pedido.createdAt
                    ? new Date(pedido.createdAt).toLocaleDateString("es-AR")
                    : "Sin fecha"}
                </span>
                {pedido.estado ? (
                  <span className="pedido__estado">{pedido.estado}</span>
                ) : null}
              </div>

              {pedido.direccionEnvio ? (
                <p className="pedido__direccion">
                  Envío a: {pedido.direccionEnvio}
                </p>
              ) : null}

              <ul className="pedido__items">
                {(pedido.items ?? []).map((item, indice) => (
                  <li key={item.producto ?? indice}>
                    {item.cantidad} × {item.nombre} — $
                    {formatearPrecio(item.precio)}
                  </li>
                ))}
              </ul>

              <p className="pedido__total">
                Total: ${formatearPrecio(pedido.total)}
              </p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export default MisPedidosPage;
