const express = require('express');
const {
  listarVentas,
  obtenerVenta,
  crearVenta,
  anularVenta,
  devolverVenta,
  resumenVentas,
} = require('../controllers/ventaController');

const router = express.Router();

router.get('/resumen', resumenVentas);
router.post('/:id/anular', anularVenta);
router.post('/:id/devolver', devolverVenta);
router.get('/:id', obtenerVenta);
router.post('/', crearVenta);
router.get('/', listarVentas);

module.exports = router;
