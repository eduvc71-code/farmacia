let facturas = [
  {
    id: 1,
    venta_id: 1,
    numero_factura: 'F001',
    autorizacion_numero: 'AUT-001',
    codigo_control: 'CC-001',
    cuFD: 'CUFD-001',
    fecha_emision: new Date().toISOString(),
    nit_cliente: '12345678',
    razon_social_cliente: 'Cliente Demo',
    total: 11.6,
    estado_siat: 'emitida',
    xml_dte: '<xml>demo</xml>',
    cuf: 'CUF-001',
    fecha_envio_siat: new Date().toISOString(),
  },
];

let nextId = 2;

const generarFactura = (req, res) => {
  const { venta_id, nit_cliente, razon_social_cliente, total } = req.body;

  if (!venta_id || !total) {
    return res.status(400).json({ success: false, message: 'Faltan datos para generar la factura' });
  }

  const factura = {
    id: nextId++,
    venta_id: Number(venta_id),
    numero_factura: `F${String(nextId - 1).padStart(3, '0')}`,
    autorizacion_numero: `AUT-${String(nextId - 1).padStart(3, '0')}`,
    codigo_control: `CC-${String(nextId - 1).padStart(3, '0')}`,
    cuFD: `CUFD-${String(nextId - 1).padStart(3, '0')}`,
    fecha_emision: new Date().toISOString(),
    nit_cliente: nit_cliente || 'SIN-NIT',
    razon_social_cliente: razon_social_cliente || 'Cliente sin nombre',
    total: Number(total),
    estado_siat: 'emitida',
    xml_dte: `<Factura id="${nextId - 1}"></Factura>`,
    cuf: `CUF-${String(nextId - 1).padStart(3, '0')}`,
    fecha_envio_siat: new Date().toISOString(),
  };

  facturas.push(factura);
  return res.status(201).json({ success: true, data: factura });
};

const obtenerFactura = (req, res) => {
  const factura = facturas.find((item) => item.id === Number(req.params.id));
  if (!factura) {
    return res.status(404).json({ success: false, message: 'Factura no encontrada' });
  }

  return res.json({ success: true, data: factura });
};

const descargarPdf = (req, res) => {
  const factura = facturas.find((item) => item.id === Number(req.params.id));
  if (!factura) {
    return res.status(404).json({ success: false, message: 'Factura no encontrada' });
  }

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=factura-${factura.id}.pdf`);
  return res.send(`PDF mock para ${factura.numero_factura}`);
};

const descargarXml = (req, res) => {
  const factura = facturas.find((item) => item.id === Number(req.params.id));
  if (!factura) {
    return res.status(404).json({ success: false, message: 'Factura no encontrada' });
  }

  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Content-Disposition', `attachment; filename=factura-${factura.id}.xml`);
  return res.send(factura.xml_dte || '<xml></xml>');
};

const anularFactura = (req, res) => {
  const factura = facturas.find((item) => item.id === Number(req.params.id));
  if (!factura) {
    return res.status(404).json({ success: false, message: 'Factura no encontrada' });
  }

  factura.estado_siat = 'anulada';
  return res.json({ success: true, data: factura, message: 'Factura anulada correctamente' });
};

const libroVentas = (req, res) => {
  res.json({
    success: true,
    data: facturas.map((factura) => ({
      id: factura.id,
      numero_factura: factura.numero_factura,
      fecha_emision: factura.fecha_emision,
      nit_cliente: factura.nit_cliente,
      razon_social_cliente: factura.razon_social_cliente,
      total: factura.total,
      estado_siat: factura.estado_siat,
    })),
    total: facturas.length,
  });
};

module.exports = {
  generarFactura,
  obtenerFactura,
  descargarPdf,
  descargarXml,
  anularFactura,
  libroVentas,
};
