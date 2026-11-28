const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Order = require('../models/Order');
const authMiddleware = require('../middlewares/auth');

// Todas las rutas de pedidos están protegidas y requieren que el usuario esté autenticado con JWT
router.use(authMiddleware);

// =========================================================================
// POST /api/pedidos (o /api/orders) → Finalizar compra y crear un nuevo pedido
// =========================================================================
router.post('/', async (req, res, next) => {
  try {
    const rawItems = req.body.items || req.body.cartItems || req.body.productos;
    const { direccionEnvio } = req.body;

    if (!rawItems || !Array.isArray(rawItems) || rawItems.length === 0) {
      return res.status(400).json({
        message: 'El pedido debe contener al menos un producto en el carrito.',
      });
    }

    // Normalizamos cada ítem para soportar tanto nombres en español como en inglés desde el front
    const itemsNormalizados = rawItems.map((item) => {
      const productoId = item.producto || item._id || item.id;
      return {
        producto: mongoose.Types.ObjectId.isValid(productoId) ? productoId : undefined,
        nombre: item.nombre || item.name || 'Producto sin nombre',
        precio: Number(item.precio !== undefined ? item.precio : item.price || 0),
        cantidad: Number(item.cantidad !== undefined ? item.cantidad : item.quantity || 1),
        imagenUrl: item.imagenUrl || item.imageUrl || item.imagen || '',
      };
    });

    // Validar que las cantidades y precios sean válidos
    const itemInvalido = itemsNormalizados.find((it) => it.precio < 0 || it.cantidad < 1);
    if (itemInvalido) {
      return res.status(400).json({
        message: 'Los ítems del pedido deben tener precios válidos y cantidad mayor o igual a 1.',
      });
    }

    // Calculamos el total automáticamente a partir de los ítems
    const totalCalculado = itemsNormalizados.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );

    // Si el frontend envió un total explícito, podemos usarlo o validar contra el calculado
    const totalFinal = req.body.total !== undefined ? Number(req.body.total) : totalCalculado;

    // Creamos el pedido vinculándolo directamente al usuario autenticado (extraído del JWT en req.user.id)
    const nuevoPedido = new Order({
      usuario: req.user.id,
      items: itemsNormalizados,
      total: totalFinal,
      estado: 'pagado',
      direccionEnvio: direccionEnvio ? direccionEnvio.toString().trim() : '',
    });

    const pedidoGuardado = await nuevoPedido.save();

    res.status(201).json({
      message: '¡Pedido registrado con éxito!',
      pedido: pedidoGuardado,
    });
  } catch (error) {
    next(error);
  }
});

// =========================================================================
// GET /api/pedidos/mis-pedidos (o /my-orders) → Historial del usuario logueado
// =========================================================================
const getMisPedidosHandler = async (req, res, next) => {
  try {
    const pedidos = await Order.find({ usuario: req.user.id })
      .populate('items.producto', 'nombre precio imagenUrl')
      .sort({ createdAt: -1 });

    res.json(pedidos);
  } catch (error) {
    next(error);
  }
};

router.get('/mis-pedidos', getMisPedidosHandler);
router.get('/my-orders', getMisPedidosHandler);

// =========================================================================
// GET /api/pedidos → Obtiene los pedidos (del usuario o todos si es admin)
// =========================================================================
router.get('/', async (req, res, next) => {
  try {
    // Si el usuario es admin puede ver todos los pedidos; si es cliente solo los suyos
    const filtro = req.user.rol === 'admin' ? {} : { usuario: req.user.id };

    const pedidos = await Order.find(filtro)
      .populate('usuario', 'username email nombre')
      .populate('items.producto', 'nombre precio imagenUrl')
      .sort({ createdAt: -1 });

    res.json(pedidos);
  } catch (error) {
    next(error);
  }
});

// =========================================================================
// GET /api/pedidos/:id → Detalle de un pedido específico
// =========================================================================
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'El ID de pedido no es válido.' });
    }

    const pedido = await Order.findById(id)
      .populate('usuario', 'username email nombre')
      .populate('items.producto', 'nombre precio imagenUrl');

    if (!pedido) {
      return res.status(404).json({ message: 'Pedido no encontrado.' });
    }

    // Verificamos que el pedido pertenezca al usuario logueado o que sea admin
    const idUsuarioPedido = pedido.usuario._id ? pedido.usuario._id.toString() : pedido.usuario.toString();
    if (idUsuarioPedido !== req.user.id && req.user.rol !== 'admin') {
      return res.status(403).json({ message: 'No tienes permiso para ver este pedido.' });
    }

    res.json(pedido);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
