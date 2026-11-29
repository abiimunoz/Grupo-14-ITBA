import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { API_URL } from "../utils/api";
import { rutaImagen } from "../utils/producto";
import "./AuthPages.css";
import "./CuentaPages.css";

const formatearPrecio = (valor) => Number(valor).toLocaleString("es-AR");

function CartPage() {
  const {
    cartItems,
    removeItemFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();
  const { currentUser, token, loading } = useAuth();
  const navigate = useNavigate();
  const [direccionEnvio, setDireccionEnvio] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  const handleFinalizarCompra = async (evento) => {
    evento.preventDefault();

    if (enviando) {
      return;
    }

    const direccion = direccionEnvio.trim();

    if (!direccion) {
      setError("Ingresá una dirección de envío.");
      return;
    }

    setError(null);
    setEnviando(true);

    try {
      const respuesta = await fetch(`${API_URL}/api/pedidos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          cartItems: cartItems.map((item) => ({
            producto: item._id,
            nombre: item.nombre,
            precio: item.precio,
            cantidad: item.cantidad,
            imagenUrl: item.imagenUrl,
          })),
          direccionEnvio: direccion,
        }),
      });

      // Si el servidor no devuelve JSON (p. ej. un 502) no rompemos el flujo
      const data = await respuesta.json().catch(() => ({}));

      if (respuesta.status === 401 || respuesta.status === 403) {
        throw new Error(
          "Tu sesión expiró. Cerrá sesión e ingresá de nuevo para finalizar la compra.",
        );
      }

      if (!respuesta.ok) {
        throw new Error(
          data.message || "No pudimos registrar tu pedido. Intentá de nuevo.",
        );
      }

      // Solo vaciamos el carrito cuando el pedido se registró bien
      clearCart();
      navigate("/mis-pedidos", { state: { pedidoCreado: true } });
    } catch (err) {
      console.error("Error al finalizar la compra:", err);
      setError(
        err instanceof TypeError
          ? "No pudimos conectarnos con el servidor. Tu carrito sigue guardado, intentá de nuevo en unos minutos."
          : err.message,
      );
      setEnviando(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <section className="pagina">
        <h1>Tu carrito</h1>
        <p>Tu carrito está vacío.</p>
        <Link to="/productos" className="btn-carrito">
          Ver productos
        </Link>
      </section>
    );
  }

  return (
    <section className="pagina">
      <h1>Tu carrito</h1>

      <ul className="carrito-lista">
        {cartItems.map((item) => (
          <li key={item._id} className="carrito-item">
            <img
              className="carrito-item__imagen"
              src={rutaImagen(item.imagenUrl)}
              alt={item.nombre}
            />

            <div className="carrito-item__info">
              <p className="carrito-item__nombre">{item.nombre}</p>
              <p className="carrito-item__precio">
                ${formatearPrecio(item.precio)} c/u
              </p>
            </div>

            <div
              className="carrito-item__cantidad"
              aria-label={`Cantidad de ${item.nombre}`}
            >
              <button
                type="button"
                onClick={() => updateQuantity(item._id, item.cantidad - 1)}
                aria-label={`Quitar una unidad de ${item.nombre}`}
              >
                −
              </button>
              <span>{item.cantidad}</span>
              <button
                type="button"
                onClick={() => updateQuantity(item._id, item.cantidad + 1)}
                aria-label={`Agregar una unidad de ${item.nombre}`}
              >
                +
              </button>
            </div>

            <p className="carrito-item__subtotal">
              ${formatearPrecio(item.precio * item.cantidad)}
            </p>

            <button
              type="button"
              className="carrito-item__quitar"
              onClick={() => removeItemFromCart(item._id)}
            >
              Quitar
            </button>
          </li>
        ))}
      </ul>

      <div className="carrito-resumen">
        <p>
          {totalItems} {totalItems === 1 ? "producto" : "productos"}
        </p>
        <p className="carrito-resumen__total">
          Total: ${formatearPrecio(totalPrice)}
        </p>
      </div>

      <div className="carrito-checkout">
        <h2>Finalizar compra</h2>

        {loading ? <p role="status">Verificando sesión...</p> : null}

        {!loading && !currentUser ? (
          <p>
            Para finalizar la compra tenés que{" "}
            <Link
              to="/login"
              state={{ from: { pathname: "/carrito" } }}
              className="auth-enlace"
            >
              iniciar sesión
            </Link>
            .
          </p>
        ) : null}

        {!loading && currentUser ? (
          <form className="auth-form" onSubmit={handleFinalizarCompra}>
            <div className="auth-campo">
              <label htmlFor="direccion-envio">Dirección de envío</label>
              <input
                id="direccion-envio"
                name="direccionEnvio"
                type="text"
                autoComplete="street-address"
                value={direccionEnvio}
                onChange={(evento) => setDireccionEnvio(evento.target.value)}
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
                Procesando pedido... puede tardar unos segundos
              </p>
            ) : null}

            <button type="submit" className="btn-carrito" disabled={enviando}>
              Finalizar compra
            </button>
          </form>
        ) : null}
      </div>
    </section>
  );
}

export default CartPage;
