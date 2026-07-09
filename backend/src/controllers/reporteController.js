const ventas = [
  { id: 1, fecha: '2026-07-01', total: 11.6, estado: 'completada' },
  { id: 2, fecha: '2026-07-02', total: 30, estado: 'completada' },
];

const productos = [
  { id: 1, nombre: 'Paracetamol 500mg', stock_actual: 25, ventas: 5 },
  { id: 2, nombre: 'Ibuprofeno', stock_actual: 8, ventas: 8 },
  { id: 3, nombre: 'Amoxicilina', stock_actual: 2, ventas: 3 },
];

const clientesTop = [
  { id: 1, nombre: 'Cliente Demo', total_comprado: 120 },
  { id: 2, nombre: 'Cliente B', total_comprado: 80 },
];

const reporteVentas = (req, res) => {
  const total = ventas.reduce((acc, venta) => acc + Number(venta.total), 0);
  return res.json({ success: true, data: { total_ventas: ventas.length, total_monto: total, detalle: ventas } });
};

const reporteInventario = (req, res) => {
  return res.json({ success: true, data: productos, total: productos.length });
};

const productosMasVendidos = (req, res) => {
  const sorted = [...productos].sort((a, b) => b.ventas - a.ventas);
  return res.json({ success: true, data: sorted, total: sorted.length });
};

const clientesTopReporte = (req, res) => {
  const sorted = [...clientesTop].sort((a, b) => b.total_comprado - a.total_comprado);
  return res.json({ success: true, data: sorted, total: sorted.length });
};

const reporteTributario = (req, res) => {
  const totalVentas = ventas.reduce((acc, venta) => acc + Number(venta.total), 0);
  const iva = totalVentas * 0.13;
  const it = totalVentas * 0.03;
  return res.json({ success: true, data: { total_ventas: totalVentas, iva, it, neto: totalVentas - iva - it } });
};

module.exports = {
  reporteVentas,
  reporteInventario,
  productosMasVendidos,
  clientesTopReporte,
  reporteTributario,
};
