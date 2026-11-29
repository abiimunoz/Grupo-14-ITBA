import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { rutaImagen } from "../utils/producto";
import "./AuthPages.css";
import "./CuentaPages.css";

const formatearPrecio = (valor) => Number(valor).toLocaleString("es-AR");

function CartPage() {
  const {
    cartItems,
    removeItemFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
  } = useCart();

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
    </section>
  );
}

export default CartPage;
