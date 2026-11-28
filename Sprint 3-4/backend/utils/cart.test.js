const {
  calcularTotalCarrito,
  validarItemCarrito,
  aplicarDescuento,
} = require('./cart');

describe('Pruebas unitarias para la lógica del Carrito de Compras', () => {
  describe('calcularTotalCarrito', () => {
    it('debería calcular el total correctamente para múltiples ítems', () => {
      // Arrange
      const carrito = [
        { nombre: 'Silla Nórdica', precio: 15000, cantidad: 2 }, // 30000
        { nombre: 'Mesa de Centro', precio: 45000, cantidad: 1 }, // 45000
      ];

      // Act
      const total = calcularTotalCarrito(carrito);

      // Assert
      expect(total).toBe(75000);
    });

    it('debería devolver 0 si el carrito está vacío o es nulo', () => {
      expect(calcularTotalCarrito([])).toBe(0);
      expect(calcularTotalCarrito(null)).toBe(0);
      expect(calcularTotalCarrito(undefined)).toBe(0);
    });

    it('debería soportar nombres de propiedades en inglés (price, quantity)', () => {
      const carritoIngles = [
        { name: 'Escritorio', price: 60000, quantity: 2 },
      ];
      expect(calcularTotalCarrito(carritoIngles)).toBe(120000);
    });
  });

  describe('validarItemCarrito', () => {
    it('debería retornar true para un producto válido', () => {
      const productoValido = {
        nombre: 'Sofá 3 Cuerpos',
        precio: 120000,
        cantidad: 1,
      };
      expect(validarItemCarrito(productoValido)).toBe(true);
    });

    it('debería retornar false si no tiene nombre o el nombre está vacío', () => {
      expect(validarItemCarrito({ precio: 5000, cantidad: 1 })).toBe(false);
      expect(validarItemCarrito({ nombre: '   ', precio: 5000 })).toBe(false);
    });

    it('debería retornar false si el precio es negativo o inválido', () => {
      expect(validarItemCarrito({ nombre: 'Silla', precio: -500 })).toBe(false);
      expect(validarItemCarrito({ nombre: 'Silla', precio: 'gratis' })).toBe(false);
    });

    it('debería retornar false si la cantidad es menor a 1', () => {
      expect(validarItemCarrito({ nombre: 'Silla', precio: 5000, cantidad: 0 })).toBe(false);
      expect(validarItemCarrito({ nombre: 'Silla', precio: 5000, cantidad: -2 })).toBe(false);
    });
  });

  describe('aplicarDescuento', () => {
    it('debería aplicar un descuento del 10% correctamente', () => {
      const total = 10000;
      const resultado = aplicarDescuento(total, 10);
      expect(resultado).toBe(9000);
    });

    it('debería devolver el total original si el descuento es 0 o negativo', () => {
      expect(aplicarDescuento(5000, 0)).toBe(5000);
      expect(aplicarDescuento(5000, -10)).toBe(5000);
    });

    it('debería devolver 0 si el descuento es del 100% o superior', () => {
      expect(aplicarDescuento(5000, 100)).toBe(0);
      expect(aplicarDescuento(5000, 150)).toBe(0);
    });
  });
});
