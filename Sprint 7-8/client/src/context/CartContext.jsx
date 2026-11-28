import { createContext, useContext, useEffect, useState } from "react";

export const CartContext = createContext(null);

function leerCarrito() {
  try {
    const guardado = localStorage.getItem("cartItems");
    const parsed = guardado ? JSON.parse(guardado) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(leerCarrito);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addItemToCart = (product) => {
    setCartItems((prev) => {
      const existe = prev.some((item) => item._id === product._id);

      if (existe) {
        return prev.map((item) =>
          item._id === product._id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item,
        );
      }

      return [
        ...prev,
        {
          _id: product._id,
          nombre: product.nombre,
          precio: product.precio,
          imagenUrl: product.imagenUrl,
          cantidad: 1,
        },
      ];
    });
  };

  const removeItemFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item._id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    setCartItems((prev) => {
      if (newQuantity <= 0) {
        return prev.filter((item) => item._id !== productId);
      }

      return prev.map((item) =>
        item._id === productId ? { ...item, cantidad: newQuantity } : item,
      );
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce(
    (total, item) => total + item.cantidad,
    0,
  );
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItemToCart,
        removeItemFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
