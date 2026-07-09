const express = require('express');
const {
  generarFactura,
  obtenerFactura,
  descargarPdf,
  descargarXml,
  anularFactura,
  libroVentas,
} = require('../controllers/facturaController');

const router = express.Router();

router.get('/libro', libroVentas);
router.post('/generar', generarFactura);
router.post('/:id/anular', anularFactura);
router.get('/:id/pdf', descargarPdf);
router.get('/:id/xml', descargarXml);
router.get('/:id', obtenerFactura);

module.exports = router;
