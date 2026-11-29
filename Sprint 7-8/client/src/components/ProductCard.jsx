import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { idProducto, rutaImagen } from "../utils/producto";
import "./ProductCard.css";

function ProductCard({ producto }) {
  const { addItemToCart } = useCart();
  const [agregado, setAgregado] = useState(false);
  const imagen = producto.imagenUrl || producto.imagen;
  const precio =
    typeof producto.precio === "number"
      ? producto.precio.toLocaleString("es-AR")
      : producto.precio;

  const handleAgregar = () => {
    addItemToCart(producto);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  };

  return (
    <article className="product-card">
      <img
        className="product-card__imagen"
        src={rutaImagen(imagen)}
        alt={producto.nombre}
        loading="lazy"
      />
      <div className="product-card__cuerpo">
        {producto.categoria ? (
          <p className="product-card__categoria">{producto.categoria}</p>
        ) : null}
        <h2 className="product-card__nombre">{producto.nombre}</h2>
        <p className="product-card__precio">${precio}</p>
        <div className="product-card__acciones">
          <button
            type="button"
            className="product-card__boton"
            onClick={handleAgregar}
          >
            {agregado ? "✓ Añadido" : "Añadir al carrito"}
          </button>
          <Link
            to={`/productos/${idProducto(producto)}`}
            className="product-card__boton product-card__boton--secundario"
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
