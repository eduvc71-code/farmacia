let ordenesCompra = [
  {
    id: 1,
    numero_orden: 'OC-001',
    proveedor_id: 1,
    usuario_id: 1,
    fecha_orden: new Date().toISOString(),
    fecha_estimada_entrega: '2026-07-10',
    fecha_recepcion: null,
    total: 150,
    estado: 'pendiente',
    observaciones: 'Pedido inicial',
    items: [{ producto_id: 1, cantidad: 10, precio_unitario: 15, subtotal: 150 }],
  },
];

let nextId = 2;

const listarOrdenesCompra = (req, res) => {
  const { estado } = req.query;
  let filtered = [...ordenesCompra];

  if (estado) {
    filtered = filtered.filter((orden) => orden.estado === estado);
  }

  return res.json({ success: true, data: filtered, total: filtered.length });
};

const obtenerOrdenCompra = (req, res) => {
  const orden = ordenesCompra.find((item) => item.id === Number(req.params.id));
  if (!orden) {
    return res.status(404).json({ success: false, message: 'Orden de compra no encontrada' });
  }

  return res.json({ success: true, data: orden });
};

const crearOrdenCompra = (req, res) => {
  const payload = req.body;
  const orden = {
    id: nextId++,
    numero_orden: payload.numero_orden || `OC-${String(nextId - 1).padStart(3, '0')}`,
    proveedor_id: Number(payload.proveedor_id || 0),
    usuario_id: Number(payload.usuario_id || 0),
    fecha_orden: new Date().toISOString(),
    fecha_estimada_entrega: payload.fecha_estimada_entrega || null,
    fecha_recepcion: null,
    total: Number(payload.total || 0),
    estado: payload.estado || 'pendiente',
    observaciones: payload.observaciones || '',
    items: Array.isArray(payload.items) ? payload.items : [],
  };

  ordenesCompra.push(orden);
  return res.status(201).json({ success: true, data: orden });
};

const actualizarOrdenCompra = (req, res) => {
  const orden = ordenesCompra.find((item) => item.id === Number(req.params.id));
  if (!orden) {
    return res.status(404).json({ success: false, message: 'Orden de compra no encontrada' });
  }

  const updated = { ...orden, ...req.body, id: orden.id };
  ordenesCompra = ordenesCompra.map((item) => (item.id === orden.id ? updated : item));
  return res.json({ success: true, data: updated });
};

const recibirOrdenCompra = (req, res) => {
  const orden = ordenesCompra.find((item) => item.id === Number(req.params.id));
  if (!orden) {
    return res.status(404).json({ success: false, message: 'Orden de compra no encontrada' });
  }

  orden.estado = 'recibida';
  orden.fecha_recepcion = new Date().toISOString();
  return res.json({ success: true, data: orden, message: 'Mercadería recibida correctamente' });
};

module.exports = {
  listarOrdenesCompra,
  obtenerOrdenCompra,
  crearOrdenCompra,
  actualizarOrdenCompra,
  recibirOrdenCompra,
};
