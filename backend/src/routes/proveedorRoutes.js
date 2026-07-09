const express = require('express');
const {
  listarProveedores,
  obtenerProveedor,
  crearProveedor,
  actualizarProveedor,
  eliminarProveedor,
} = require('../controllers/proveedorController');

const router = express.Router();

router.get('/:id', obtenerProveedor);
router.put('/:id', actualizarProveedor);
router.delete('/:id', eliminarProveedor);
router.post('/', crearProveedor);
router.get('/', listarProveedores);

module.exports = router;
