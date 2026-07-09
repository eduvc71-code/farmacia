let recetas = [
  {
    id: 1,
    numero_receta: 'R-001',
    paciente_nombre: 'Ana Gómez',
    paciente_ci: '1234567',
    paciente_edad: 32,
    medico_nombre: 'Dr. López',
    medico_matricula: 'M-100',
    fecha_receta: '2026-07-01',
    diagnostico: 'Dolor de cabeza',
    usuario_registro: 1,
    estado: 'vigente',
    fecha_creacion: new Date().toISOString(),
    items: [{ producto_id: 1, cantidad: 2, indicaciones: 'Cada 8 horas', dispensado: false }],
  },
];

let nextId = 2;

const listarRecetas = (req, res) => {
  const { estado } = req.query;
  let filtered = [...recetas];

  if (estado) {
    filtered = filtered.filter((receta) => receta.estado === estado);
  }

  return res.json({ success: true, data: filtered, total: filtered.length });
};

const obtenerReceta = (req, res) => {
  const receta = recetas.find((item) => item.id === Number(req.params.id));
  if (!receta) {
    return res.status(404).json({ success: false, message: 'Receta no encontrada' });
  }

  return res.json({ success: true, data: receta });
};

const crearReceta = (req, res) => {
  const payload = req.body;
  const receta = {
    id: nextId++,
    numero_receta: payload.numero_receta || `R-${String(nextId - 1).padStart(3, '0')}`,
    paciente_nombre: payload.paciente_nombre || '',
    paciente_ci: payload.paciente_ci || '',
    paciente_edad: Number(payload.paciente_edad || 0),
    medico_nombre: payload.medico_nombre || '',
    medico_matricula: payload.medico_matricula || '',
    fecha_receta: payload.fecha_receta || new Date().toISOString(),
    diagnostico: payload.diagnostico || '',
    usuario_registro: Number(payload.usuario_registro || 0),
    estado: payload.estado || 'vigente',
    fecha_creacion: new Date().toISOString(),
    items: Array.isArray(payload.items) ? payload.items : [],
  };

  recetas.push(receta);
  return res.status(201).json({ success: true, data: receta });
};

const actualizarReceta = (req, res) => {
  const receta = recetas.find((item) => item.id === Number(req.params.id));
  if (!receta) {
    return res.status(404).json({ success: false, message: 'Receta no encontrada' });
  }

  const updated = { ...receta, ...req.body, id: receta.id };
  recetas = recetas.map((item) => (item.id === receta.id ? updated : item));
  return res.json({ success: true, data: updated });
};

const dispensarReceta = (req, res) => {
  const receta = recetas.find((item) => item.id === Number(req.params.id));
  if (!receta) {
    return res.status(404).json({ success: false, message: 'Receta no encontrada' });
  }

  receta.estado = 'completada';
  receta.items = receta.items.map((item) => ({ ...item, dispensado: true }));
  return res.json({ success: true, data: receta, message: 'Medicamentos dispensados correctamente' });
};

module.exports = {
  listarRecetas,
  obtenerReceta,
  crearReceta,
  actualizarReceta,
  dispensarReceta,
};
