const express = require('express');
const {
  upload,
  listarProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  importarProductos,
  alertasProductos,
} = require('../controllers/productoController');

const router = express.Router();

router.get('/alertas', alertasProductos);
router.post('/import', upload.single('file'), importarProductos);
router.get('/:id', obtenerProducto);
router.put('/:id', actualizarProducto);
router.delete('/:id', eliminarProducto);
router.get('/', listarProductos);
router.post('/', crearProducto);

module.exports = router;
