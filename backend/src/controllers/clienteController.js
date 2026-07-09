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
    estado: true,
    fecha_creacion: new Date().toISOString(),
    historial: [
      { id: 1, numero_venta: 'V-001', fecha: '2026-07-01', total: 11.6, estado: 'completada' },
    ],
  },
];

let nextId = 2;

const listarClientes = (req, res) => {
  const { q, estado } = req.query;
  let filtered = [...clientes];

  if (q) {
    const term = q.toLowerCase();
    filtered = filtered.filter((cliente) =>
      cliente.nombre_razon_social.toLowerCase().includes(term) || cliente.numero_documento.includes(term)
    );
  }

  if (estado !== undefined) {
    const value = estado === 'true';
    filtered = filtered.filter((cliente) => cliente.estado === value);
  }

  return res.json({ success: true, data: filtered, total: filtered.length });
};

const obtenerCliente = (req, res) => {
  const cliente = clientes.find((item) => item.id === Number(req.params.id));
  if (!cliente) {
    return res.status(404).json({ success: false, message: 'Cliente no encontrado' });
  }

  return res.json({ success: true, data: cliente });
};

const crearCliente = (req, res) => {
  const payload = req.body;
  const cliente = {
    id: nextId++,
    tipo_documento: payload.tipo_documento || 'CI',
    numero_documento: payload.numero_documento || '',
    nombre_razon_social: payload.nombre_razon_social || '',
    direccion: payload.direccion || '',
    telefono: payload.telefono || '',
    email: payload.email || '',
    tipo_cliente: payload.tipo_cliente || 'normal',
    puntos_fidelidad: Number(payload.puntos_fidelidad || 0),
    estado: payload.estado !== undefined ? Boolean(payload.estado) : true,
    fecha_creacion: new Date().toISOString(),
    historial: [],
  };

  clientes.push(cliente);
  return res.status(201).json({ success: true, data: cliente });
};

const actualizarCliente = (req, res) => {
  const cliente = clientes.find((item) => item.id === Number(req.params.id));
  if (!cliente) {
    return res.status(404).json({ success: false, message: 'Cliente no encontrado' });
  }

  const updated = { ...cliente, ...req.body, id: cliente.id };
  clientes = clientes.map((item) => (item.id === cliente.id ? updated : item));
  return res.json({ success: true, data: updated });
};

const eliminarCliente = (req, res) => {
  const cliente = clientes.find((item) => item.id === Number(req.params.id));
  if (!cliente) {
    return res.status(404).json({ success: false, message: 'Cliente no encontrado' });
  }

  cliente.estado = false;
  return res.json({ success: true, data: cliente, message: 'Cliente eliminado correctamente' });
};

const historialCliente = (req, res) => {
  const cliente = clientes.find((item) => item.id === Number(req.params.id));
  if (!cliente) {
    return res.status(404).json({ success: false, message: 'Cliente no encontrado' });
  }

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
