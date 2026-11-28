// Funciones de utilidad para la lógica del carrito de compras y pedidos

/**
 * Calcula el total a pagar sumando el precio * cantidad de cada ítem del carrito
 * @param {Array} items - Lista de ítems en el carrito
 * @returns {number} Total calculado
 */
const calcularTotalCarrito = (items) => {
  if (!items || !Array.isArray(items) || items.length === 0) {
    return 0;
  }

  return items.reduce((total, item) => {
    const precio = Number(item.precio !== undefined ? item.precio : item.price || 0);
    const cantidad = Number(item.cantidad !== undefined ? item.cantidad : item.quantity || 1);

    if (precio < 0 || cantidad < 0) {
      return total;
    }

    return total + precio * cantidad;
  }, 0);
};

/**
 * Valida si un producto a agregar al carrito cumple con los campos obligatorios
 * @param {Object} item - Objeto del producto
 * @returns {boolean} True si es válido
 */
const validarItemCarrito = (item) => {
  if (!item || typeof item !== 'object') return false;

  const nombre = item.nombre || item.name;
  const precio = item.precio !== undefined ? item.precio : item.price;
  const cantidad = item.cantidad !== undefined ? item.cantidad : item.quantity;

  if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
    return false;
  }

  if (typeof precio !== 'number' || isNaN(precio) || precio < 0) {
    return false;
  }

  if (cantidad !== undefined && (typeof cantidad !== 'number' || cantidad < 1)) {
    return false;
  }

  return true;
};

/**
 * Aplica un cupón o porcentaje de descuento a un monto
 * @param {number} total - Monto original
 * @param {number} porcentaje - Porcentaje entre 0 y 100
 * @returns {number} Monto final con descuento
 */
const aplicarDescuento = (total, porcentaje) => {
  if (typeof total !== 'number' || total <= 0) return 0;
  if (typeof porcentaje !== 'number' || porcentaje <= 0) return total;
  if (porcentaje >= 100) return 0;

  const descuento = (total * porcentaje) / 100;
  return total - descuento;
};

module.exports = {
  calcularTotalCarrito,
  validarItemCarrito,
  aplicarDescuento,
};
