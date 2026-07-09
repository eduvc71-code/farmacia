let configuracion = {
  empresa: 'Farmacia Demo',
  moneda: 'BOB',
  iva: 0.13,
  it: 0.03,
  email_notificaciones: 'notificaciones@demo.com',
  tema: 'claro',
};

const obtenerConfiguracion = (req, res) => {
  return res.json({ success: true, data: configuracion });
};

const actualizarConfiguracion = (req, res) => {
  configuracion = { ...configuracion, ...req.body };
  return res.json({ success: true, data: configuracion, message: 'Configuración actualizada' });
};

const generarBackup = (req, res) => {
  return res.json({
    success: true,
    data: {
      archivo: 'backup-farmacia.json',
      fecha: new Date().toISOString(),
      contenido: configuracion,
    },
  });
};

const restaurarBackup = (req, res) => {
  const payload = req.body;
  if (!payload || typeof payload !== 'object') {
    return res.status(400).json({ success: false, message: 'No se proporcionó un backup válido' });
  }

  configuracion = { ...configuracion, ...payload };
  return res.json({ success: true, data: configuracion, message: 'Backup restaurado correctamente' });
};

module.exports = {
  obtenerConfiguracion,
  actualizarConfiguracion,
  generarBackup,
  restaurarBackup,
};
