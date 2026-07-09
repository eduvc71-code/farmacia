const express = require('express');

const router = express.Router();

let ventas = [
  {
    id: 1,
    numero_venta: 'V-001',
    fecha_venta: new Date().toISOString(),
    cliente_id: 1,
    usuario_id: 1,
    subtotal: 10,
    descuento: 0,
    iva: 1.6,
    total: 11.6,
    metodo_pago: 'efectivo',
    estado: 'completada',
    observaciones: 'Venta demo',
    items: [
      { producto_id: 1, cantidad: 2, precio_unitario: 5, descuento: 0, subtotal: 10 },
    ],
  },
];

let nextId = 2;

const toNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const normalizeVenta = (payload) => {
  const items = Array.isArray(payload.items) ? payload.items : [];
  const subtotal = items.reduce((sum, item) => sum + toNumber(item.subtotal), 0);
  const descuento = toNumber(payload.descuento);
  const iva = subtotal * 0.16;
  const total = subtotal - descuento + iva;

  return {
    numero_venta: payload.numero_venta || `V-${String(nextId).padStart(3, '0')}`,
    cliente_id: toNumber(payload.cliente_id),
    usuario_id: toNumber(payload.usuario_id),
    subtotal,
    descuento,
    iva,
    total,
    metodo_pago: payload.metodo_pago || 'efectivo',
    estado: payload.estado || 'completada',
    observaciones: payload.observaciones || '',
    items,
  };
};

const listarVentas = (req, res) => {
  const { estado, cliente, usuario } = req.query;
  let filtered = [...ventas];

  if (estado) {
    filtered = filtered.filter((venta) => venta.estado === estado);
  }

  if (cliente) {
    filtered = filtered.filter((venta) => String(venta.cliente_id) === String(cliente));
  }

  if (usuario) {
    filtered = filtered.filter((venta) => String(venta.usuario_id) === String(usuario));
  }

  return res.json({ success: true, data: filtered, total: filtered.length });
};

const obtenerVenta = (req, res) => {
  const venta = ventas.find((item) => item.id === Number(req.params.id));
  if (!venta) {
    return res.status(404).json({ success: false, message: 'Venta no encontrada' });
  }

  return res.json({ success: true, data: venta });
};

const crearVenta = (req, res) => {
  const payload = normalizeVenta(req.body);
  if (!payload.items.length) {
    return res.status(400).json({ success: false, message: 'La venta debe incluir al menos un producto' });
  }

  const venta = {
    id: nextId++,
    ...payload,
    fecha_venta: new Date().toISOString(),
  };

  ventas.push(venta);
  return res.status(201).json({ success: true, data: venta });
};

const anularVenta = (req, res) => {
  const venta = ventas.find((item) => item.id === Number(req.params.id));
  if (!venta) {
    return res.status(404).json({ success: false, message: 'Venta no encontrada' });
  }

  if (venta.estado === 'anulada') {
    return res.status(400).json({ success: false, message: 'La venta ya está anulada' });
  }

  venta.estado = 'anulada';
  venta.observaciones = `${venta.observaciones || ''} | anulada`.trim();
  return res.json({ success: true, data: venta, message: 'Venta anulada correctamente' });
};

const devolverVenta = (req, res) => {
  const venta = ventas.find((item) => item.id === Number(req.params.id));
  if (!venta) {
    return res.status(404).json({ success: false, message: 'Venta no encontrada' });
  }

  if (venta.estado === 'devuelta') {
    return res.status(400).json({ success: false, message: 'La venta ya fue devuelta' });
  }

  venta.estado = 'devuelta';
  venta.observaciones = `${venta.observaciones || ''} | devuelta`.trim();
  return res.json({ success: true, data: venta, message: 'Venta devuelta correctamente' });
};

const resumenVentas = (req, res) => {
  const completadas = ventas.filter((venta) => venta.estado === 'completada').length;
  const anuladas = ventas.filter((venta) => venta.estado === 'anulada').length;
  const devueltas = ventas.filter((venta) => venta.estado === 'devuelta').length;
  const totalVentas = ventas.reduce((sum, venta) => sum + toNumber(venta.total), 0);

  return res.json({
    success: true,
    data: {
      total_ventas: ventas.length,
      completadas,
      anuladas,
      devueltas,
      total_monto: totalVentas,
    },
  });
};

module.exports = {
  listarVentas,
  obtenerVenta,
  crearVenta,
  anularVenta,
  devolverVenta,
  resumenVentas,
};
