const express = require('express');
const {
  reporteVentas,
  reporteInventario,
  productosMasVendidos,
  clientesTopReporte,
  reporteTributario,
} = require('../controllers/reporteController');

const router = express.Router();

router.get('/ventas', reporteVentas);
router.get('/inventario', reporteInventario);
router.get('/productos-mas-vendidos', productosMasVendidos);
router.get('/clientes-top', clientesTopReporte);
router.get('/tributario', reporteTributario);

module.exports = router;
