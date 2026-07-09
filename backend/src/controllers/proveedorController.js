let proveedores = [
  {
    id: 1,
    nit: '123456789',
    razon_social: 'Proveedor Demo',
    direccion: 'Av. Principal',
    telefono: '70000002',
    email: 'proveedor@demo.com',
    contacto: 'Juan Pérez',
    condiciones_pago: '30 días',
    estado: true,
    fecha_creacion: new Date().toISOString(),
  },
];

let nextId = 2;

const listarProveedores = (req, res) => {
  const { q, estado } = req.query;
  let filtered = [...proveedores];

  if (q) {
    const term = q.toLowerCase();
    filtered = filtered.filter((proveedor) =>
      proveedor.razon_social.toLowerCase().includes(term) || proveedor.nit.includes(term)
    );
  }

  if (estado !== undefined) {
    const value = estado === 'true';
    filtered = filtered.filter((proveedor) => proveedor.estado === value);
  }

  return res.json({ success: true, data: filtered, total: filtered.length });
};

const obtenerProveedor = (req, res) => {
  const proveedor = proveedores.find((item) => item.id === Number(req.params.id));
  if (!proveedor) {
    return res.status(404).json({ success: false, message: 'Proveedor no encontrado' });
  }

  return res.json({ success: true, data: proveedor });
};

const crearProveedor = (req, res) => {
  const payload = req.body;
  const proveedor = {
    id: nextId++,
    nit: payload.nit || '',
    razon_social: payload.razon_social || '',
    direccion: payload.direccion || '',
    telefono: payload.telefono || '',
    email: payload.email || '',
    contacto: payload.contacto || '',
    condiciones_pago: payload.condiciones_pago || '',
    estado: payload.estado !== undefined ? Boolean(payload.estado) : true,
    fecha_creacion: new Date().toISOString(),
  };

  proveedores.push(proveedor);
  return res.status(201).json({ success: true, data: proveedor });
};

const actualizarProveedor = (req, res) => {
  const proveedor = proveedores.find((item) => item.id === Number(req.params.id));
  if (!proveedor) {
    return res.status(404).json({ success: false, message: 'Proveedor no encontrado' });
  }

  const updated = { ...proveedor, ...req.body, id: proveedor.id };
  proveedores = proveedores.map((item) => (item.id === proveedor.id ? updated : item));
  return res.json({ success: true, data: updated });
};

const eliminarProveedor = (req, res) => {
  const proveedor = proveedores.find((item) => item.id === Number(req.params.id));
  if (!proveedor) {
    return res.status(404).json({ success: false, message: 'Proveedor no encontrado' });
  }

  proveedor.estado = false;
  return res.json({ success: true, data: proveedor, message: 'Proveedor eliminado correctamente' });
};

module.exports = {
  listarProveedores,
  obtenerProveedor,
  crearProveedor,
  actualizarProveedor,
  eliminarProveedor,
};
