const { Op } = require('sequelize');
const { Cliente, Venta, isDatabaseReady } = require('../models');

let clientes = [
  {
    id: 1,
    tipo_documento: 'CI',
    numero_documento: '12345678',
    nombre_razon_social: 'Cliente Demo',
    direccion: 'Calle 1',
    telefono: '70000001',
    email: 'cliente@demo.com',
    tipo_cliente: 'frecuente',
    puntos_fidelidad: 120,
    descuento_porcentaje: 0,
    fecha_nacimiento: null,
    observaciones: '',
    estado: true,
    fecha_creacion: new Date().toISOString(),
    historial: [{ id: 1, numero_venta: 'V-001', fecha: '2026-07-01', total: 11.6, estado: 'completada' }],
  },
];

let nextId = 2;

const toNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const toBoolean = (value, defaultValue = true) => {
  if (value === undefined || value === null || value === '') return defaultValue;
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') return ['true', '1', 'si', 'sí'].includes(value.toLowerCase());
  return Boolean(value);
};

const normalizeCliente = (payload) => ({
  tipo_documento: payload.tipo_documento || 'NINGUNO',
  numero_documento: payload.numero_documento || null,
  nombre_razon_social: payload.nombre_razon_social || '',
  direccion: payload.direccion || null,
  telefono: payload.telefono || null,
  email: payload.email || null,
  tipo_cliente: payload.tipo_cliente || 'normal',
  puntos_fidelidad: toNumber(payload.puntos_fidelidad),
  descuento_porcentaje: toNumber(payload.descuento_porcentaje),
  fecha_nacimiento: payload.fecha_nacimiento || null,
  observaciones: payload.observaciones || null,
  estado: toBoolean(payload.estado, true),
});

const serializeCliente = (cliente) => (cliente.toJSON ? cliente.toJSON() : cliente);

const listarClientes = async (req, res) => {
  const { q, estado, tipo_cliente } = req.query;

  if (isDatabaseReady()) {
    const where = {};

    if (q) {
      where[Op.or] = [
        { nombre_razon_social: { [Op.iLike]: `%${q}%` } },
        { numero_documento: { [Op.iLike]: `%${q}%` } },
        { telefono: { [Op.iLike]: `%${q}%` } },
      ];
    }

    if (estado !== undefined) where.estado = estado === 'true';
    if (tipo_cliente) where.tipo_cliente = tipo_cliente;

    const rows = await Cliente.findAll({ where, order: [['id', 'ASC']] });
    return res.json({ success: true, data: rows.map(serializeCliente), total: rows.length });
  }

  let filtered = [...clientes];

  if (q) {
    const term = q.toLowerCase();
    filtered = filtered.filter(
      (cliente) =>
        cliente.nombre_razon_social.toLowerCase().includes(term) ||
        String(cliente.numero_documento || '').includes(term) ||
        String(cliente.telefono || '').includes(term)
    );
  }

  if (estado !== undefined) {
    const value = estado === 'true';
    filtered = filtered.filter((cliente) => cliente.estado === value);
  }

  if (tipo_cliente) {
    filtered = filtered.filter((cliente) => cliente.tipo_cliente === tipo_cliente);
  }

  return res.json({ success: true, data: filtered, total: filtered.length });
};

const obtenerCliente = async (req, res) => {
  if (isDatabaseReady()) {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ success: false, message: 'Cliente no encontrado' });
    return res.json({ success: true, data: serializeCliente(cliente) });
  }

  const cliente = clientes.find((item) => item.id === Number(req.params.id));
  if (!cliente) return res.status(404).json({ success: false, message: 'Cliente no encontrado' });

  return res.json({ success: true, data: cliente });
};

const crearCliente = async (req, res) => {
  const payload = normalizeCliente(req.body);

  if (!payload.nombre_razon_social) {
    return res.status(400).json({ success: false, message: 'El nombre del cliente es obligatorio' });
  }

  if (isDatabaseReady()) {
    const cliente = await Cliente.create(payload);
    return res.status(201).json({ success: true, data: serializeCliente(cliente) });
  }

  const cliente = {
    id: nextId++,
    ...payload,
    fecha_creacion: new Date().toISOString(),
    historial: [],
  };

  clientes.push(cliente);
  return res.status(201).json({ success: true, data: cliente });
};

const actualizarCliente = async (req, res) => {
  if (isDatabaseReady()) {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ success: false, message: 'Cliente no encontrado' });

    await cliente.update(normalizeCliente({ ...serializeCliente(cliente), ...req.body }));
    return res.json({ success: true, data: serializeCliente(cliente) });
  }

  const cliente = clientes.find((item) => item.id === Number(req.params.id));
  if (!cliente) return res.status(404).json({ success: false, message: 'Cliente no encontrado' });

  const updated = { ...cliente, ...normalizeCliente({ ...cliente, ...req.body }), id: cliente.id };
  clientes = clientes.map((item) => (item.id === cliente.id ? updated : item));
  return res.json({ success: true, data: updated });
};

const eliminarCliente = async (req, res) => {
  if (isDatabaseReady()) {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ success: false, message: 'Cliente no encontrado' });

    await cliente.update({ estado: false });
    return res.json({ success: true, data: serializeCliente(cliente), message: 'Cliente eliminado correctamente' });
  }

  const cliente = clientes.find((item) => item.id === Number(req.params.id));
  if (!cliente) return res.status(404).json({ success: false, message: 'Cliente no encontrado' });

  cliente.estado = false;
  return res.json({ success: true, data: cliente, message: 'Cliente eliminado correctamente' });
};

const historialCliente = async (req, res) => {
  if (isDatabaseReady()) {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ success: false, message: 'Cliente no encontrado' });

    const ventas = await Venta.findAll({
      where: { cliente_id: req.params.id },
      order: [['fecha_venta', 'DESC']],
    });

    return res.json({ success: true, data: ventas, total: ventas.length });
  }

  const cliente = clientes.find((item) => item.id === Number(req.params.id));
  if (!cliente) return res.status(404).json({ success: false, message: 'Cliente no encontrado' });

  return res.json({ success: true, data: cliente.historial || [], total: (cliente.historial || []).length });
};

module.exports = {
  listarClientes,
  obtenerCliente,
  crearCliente,
  actualizarCliente,
  eliminarCliente,
  historialCliente,
};
