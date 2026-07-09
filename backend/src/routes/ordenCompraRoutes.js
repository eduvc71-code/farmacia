const express = require('express');
const {
  listarOrdenesCompra,
  obtenerOrdenCompra,
  crearOrdenCompra,
  actualizarOrdenCompra,
  recibirOrdenCompra,
} = require('../controllers/ordenCompraController');

const router = express.Router();

router.post('/:id/recibir', recibirOrdenCompra);
router.get('/:id', obtenerOrdenCompra);
router.put('/:id', actualizarOrdenCompra);
router.post('/', crearOrdenCompra);
router.get('/', listarOrdenesCompra);

module.exports = router;
