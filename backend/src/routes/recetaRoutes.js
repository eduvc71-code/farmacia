const express = require('express');
const {
  listarRecetas,
  obtenerReceta,
  crearReceta,
  actualizarReceta,
  dispensarReceta,
} = require('../controllers/recetaController');

const router = express.Router();

router.post('/:id/dispensar', dispensarReceta);
router.get('/:id', obtenerReceta);
router.put('/:id', actualizarReceta);
router.post('/', crearReceta);
router.get('/', listarRecetas);

module.exports = router;
