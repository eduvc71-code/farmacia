const express = require('express');
const {
  listarClientes,
  obtenerCliente,
  crearCliente,
  actualizarCliente,
  eliminarCliente,
  historialCliente,
} = require('../controllers/clienteController');

const router = express.Router();

router.get('/:id/historial', historialCliente);
router.get('/:id', obtenerCliente);
router.put('/:id', actualizarCliente);
router.delete('/:id', eliminarCliente);
router.post('/', crearCliente);
router.get('/', listarClientes);

module.exports = router;
