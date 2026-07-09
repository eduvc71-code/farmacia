const express = require('express');
const {
  obtenerConfiguracion,
  actualizarConfiguracion,
  generarBackup,
  restaurarBackup,
} = require('../controllers/configuracionController');

const router = express.Router();

router.get('/backup', generarBackup);
router.post('/restore', restaurarBackup);
router.put('/', actualizarConfiguracion);
router.get('/', obtenerConfiguracion);

module.exports = router;
