const multer = require('multer');
const XLSX = require('xlsx');
const { Op, Sequelize } = require('sequelize');
const { Producto, isDatabaseReady } = require('../models');

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

let productos = [
  {
    id: 1,
    codigo_barras: '750000000001',
    codigo_interno: 'P001',
    nombre: 'Paracetamol 500mg',
    principio_activo: 'Acetaminofen',
    categoria_id: 1,
    descripcion: 'Analgesico de uso general',
    laboratorio: 'LabDemo',
    presentacion: 'Tabletas',
    ubicacion: 'A1',
    precio_compra: 1.5,
    precio_venta: 2.5,
    stock_actual: 25,
    stock_minimo: 10,
    lote: 'LOT-001',
    fecha_vencimiento: '2026-12-31',
    requiere_receta: false,
    es_controlado: false,
    estado: true,
    fecha_creacion: new Date().toISOString(),
    fecha_actualizacion: new Date().toISOString(),
  },
];

let nextId = 2;

const toNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const toBoolean = (value, defaultValue = false) => {
  if (value === undefined || value === null || value === '') return defaultValue;
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') return ['true', '1', 'si', 'sí'].includes(value.toLowerCase());
  return Boolean(value);
};

const normalizeProduct = (payload, options = {}) => ({
  codigo_barras: payload.codigo_barras || null,
  codigo_interno: payload.codigo_interno || (options.assignInternalCode ? `P${String(nextId).padStart(3, '0')}` : null),
  nombre: payload.nombre || '',
  principio_activo: payload.principio_activo || '',
  categoria_id: payload.categoria_id ? toNumber(payload.categoria_id) : null,
  descripcion: payload.descripcion || '',
  laboratorio: payload.laboratorio || '',
  presentacion: payload.presentacion || '',
  ubicacion: payload.ubicacion || '',
  precio_compra: toNumber(payload.precio_compra),
  precio_venta: toNumber(payload.precio_venta),
  stock_actual: toNumber(payload.stock_actual),
  stock_minimo: toNumber(payload.stock_minimo || 10),
  lote: payload.lote || '',
  fecha_vencimiento: payload.fecha_vencimiento || null,
  requiere_receta: toBoolean(payload.requiere_receta),
  es_controlado: toBoolean(payload.es_controlado),
  estado: toBoolean(payload.estado, true),
});

const serializeProduct = (producto) => (producto.toJSON ? producto.toJSON() : producto);

const parseCSV = (text) => {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return [];
  }

  const headers = lines[0].split(',').map((header) => header.replace(/^"|"$/g, '').trim());

  return lines.slice(1).map((line) => {
    const values = line.split(',').map((value) => value.replace(/^"|"$/g, '').trim());
    return headers.reduce((accumulator, header, index) => {
      accumulator[header] = values[index] || '';
      return accumulator;
    }, {});
  });
};

const parseImportedItems = async (req) => {
  if (req.file) {
    const fileName = req.file.originalname.toLowerCase();
    if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
      const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      return XLSX.utils.sheet_to_json(sheet, { defval: '' });
    }

    if (fileName.endsWith('.csv')) {
      return parseCSV(req.file.buffer.toString('utf8'));
    }
  }

  if (Array.isArray(req.body)) return req.body;
  if (Array.isArray(req.body?.items)) return req.body.items;

  if (typeof req.body?.items === 'string') {
    try {
      return JSON.parse(req.body.items);
    } catch (error) {
      return [];
    }
  }

  return [];
};

const buildProductWhere = ({ q, categoria, stockMin, stockMax, vencimiento, soloActivos }) => {
  const where = {};

  if (q) {
    where[Op.or] = [
      { nombre: { [Op.iLike]: `%${q}%` } },
      { codigo_barras: { [Op.iLike]: `%${q}%` } },
      { codigo_interno: { [Op.iLike]: `%${q}%` } },
    ];
  }

  if (categoria) where.categoria_id = Number(categoria);
  if (soloActivos === 'true') where.estado = true;

  if (stockMin !== undefined || stockMax !== undefined) {
    where.stock_actual = {};
    if (stockMin !== undefined) where.stock_actual[Op.gte] = Number(stockMin);
    if (stockMax !== undefined) where.stock_actual[Op.lte] = Number(stockMax);
  }

  if (vencimiento === 'proxima') {
    const limitDate = new Date();
    limitDate.setMonth(limitDate.getMonth() + 3);
    where.fecha_vencimiento = { [Op.lte]: limitDate };
  }

  return where;
};

const listarProductos = async (req, res) => {
  const { q, categoria, stockMin, stockMax, vencimiento, soloActivos } = req.query;

  if (isDatabaseReady()) {
    const rows = await Producto.findAll({
      where: buildProductWhere({ q, categoria, stockMin, stockMax, vencimiento, soloActivos }),
      order: [['id', 'ASC']],
    });

    return res.json({ success: true, data: rows.map(serializeProduct), total: rows.length });
  }

  let filtered = [...productos];

  if (q) {
    const query = q.toLowerCase();
    filtered = filtered.filter((producto) =>
      producto.nombre.toLowerCase().includes(query) ||
      producto.codigo_barras.includes(query) ||
      producto.codigo_interno.toLowerCase().includes(query)
    );
  }

  if (categoria) filtered = filtered.filter((producto) => String(producto.categoria_id) === String(categoria));
  if (soloActivos === 'true') filtered = filtered.filter((producto) => producto.estado);
  if (stockMin !== undefined) filtered = filtered.filter((producto) => producto.stock_actual >= Number(stockMin));
  if (stockMax !== undefined) filtered = filtered.filter((producto) => producto.stock_actual <= Number(stockMax));

  if (vencimiento === 'proxima') {
    const limitDate = new Date();
    limitDate.setMonth(limitDate.getMonth() + 3);
    filtered = filtered.filter((producto) => producto.fecha_vencimiento && new Date(producto.fecha_vencimiento) <= limitDate);
  }

  return res.json({ success: true, data: filtered, total: filtered.length });
};

const obtenerProducto = async (req, res) => {
  if (isDatabaseReady()) {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ success: false, message: 'Producto no encontrado' });
    return res.json({ success: true, data: serializeProduct(producto) });
  }

  const producto = productos.find((item) => item.id === Number(req.params.id));
  if (!producto) return res.status(404).json({ success: false, message: 'Producto no encontrado' });
  return res.json({ success: true, data: producto });
};

const crearProducto = async (req, res) => {
  const productPayload = normalizeProduct(req.body, { assignInternalCode: !isDatabaseReady() });

  if (!productPayload.nombre) {
    return res.status(400).json({ success: false, message: 'El nombre del producto es obligatorio' });
  }

  if (isDatabaseReady()) {
    const producto = await Producto.create(productPayload);
    return res.status(201).json({ success: true, data: serializeProduct(producto) });
  }

  const producto = {
    id: nextId++,
    ...productPayload,
    fecha_creacion: new Date().toISOString(),
    fecha_actualizacion: new Date().toISOString(),
  };

  productos.push(producto);
  return res.status(201).json({ success: true, data: producto });
};

const actualizarProducto = async (req, res) => {
  if (isDatabaseReady()) {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ success: false, message: 'Producto no encontrado' });

    await producto.update(normalizeProduct({ ...serializeProduct(producto), ...req.body }));
    return res.json({ success: true, data: serializeProduct(producto) });
  }

  const producto = productos.find((item) => item.id === Number(req.params.id));
  if (!producto) return res.status(404).json({ success: false, message: 'Producto no encontrado' });

  const updated = {
    ...producto,
    ...req.body,
    id: producto.id,
    fecha_actualizacion: new Date().toISOString(),
  };

  productos = productos.map((item) => (item.id === producto.id ? updated : item));
  return res.json({ success: true, data: updated });
};

const eliminarProducto = async (req, res) => {
  if (isDatabaseReady()) {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ success: false, message: 'Producto no encontrado' });

    await producto.update({ estado: false });
    return res.json({ success: true, data: serializeProduct(producto), message: 'Producto eliminado correctamente' });
  }

  const producto = productos.find((item) => item.id === Number(req.params.id));
  if (!producto) return res.status(404).json({ success: false, message: 'Producto no encontrado' });

  const removed = {
    ...producto,
    estado: false,
    fecha_actualizacion: new Date().toISOString(),
  };

  productos = productos.map((item) => (item.id === producto.id ? removed : item));
  return res.json({ success: true, data: removed, message: 'Producto eliminado correctamente' });
};

const importarProductos = async (req, res) => {
  try {
    const items = await parseImportedItems(req);
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No se recibieron productos para importar' });
    }

    let imported;

    if (isDatabaseReady()) {
      const created = await Producto.bulkCreate(items.map(normalizeProduct), { returning: true });
      imported = created.map(serializeProduct);
    } else {
      imported = items.map((item) => {
        const producto = {
          id: nextId++,
          ...normalizeProduct(item, { assignInternalCode: true }),
          fecha_creacion: new Date().toISOString(),
          fecha_actualizacion: new Date().toISOString(),
        };
        productos.push(producto);
        return producto;
      });
    }

    return res.status(201).json({ success: true, data: imported, total: imported.length });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'No se pudo importar el archivo', error: error.message });
  }
};

const alertasProductos = async (req, res) => {
  if (isDatabaseReady()) {
    const limitDate = new Date();
    limitDate.setMonth(limitDate.getMonth() + 3);

    const alerts = await Producto.findAll({
      where: {
        estado: true,
        [Op.or]: [
          Sequelize.where(Sequelize.col('stock_actual'), Op.lte, Sequelize.col('stock_minimo')),
          { fecha_vencimiento: { [Op.lte]: limitDate } },
        ],
      },
      order: [['id', 'ASC']],
    });

    return res.json({ success: true, data: alerts.map(serializeProduct), total: alerts.length });
  }

  const alerts = productos.filter(
    (producto) => producto.estado && (producto.stock_actual <= producto.stock_minimo || producto.fecha_vencimiento)
  );
  return res.json({ success: true, data: alerts, total: alerts.length });
};

module.exports = {
  upload,
  listarProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  importarProductos,
  alertasProductos,
};
