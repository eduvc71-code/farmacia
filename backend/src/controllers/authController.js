const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const { Usuario, isDatabaseReady } = require('../models');

const users = [
  {
    id: 1,
    nombre: 'Administrador',
    username: 'admin',
    email: 'admin@farmacia.com',
    rol: 'admin',
    password_hash: bcrypt.hashSync('admin123', 10),
    estado: true,
  },
];

const publicUser = (user) => ({
  id: user.id,
  name: user.nombre,
  nombre: user.nombre,
  username: user.username,
  email: user.email,
  role: user.rol,
  rol: user.rol,
});

const signToken = (user) =>
  jwt.sign(
    { id: user.id, email: user.email, username: user.username, role: user.rol, rol: user.rol },
    process.env.JWT_SECRET || 'dev-secret',
    { expiresIn: '8h' }
  );

const findUserInMemory = (identifier) =>
  users.find((candidate) => candidate.email === identifier || candidate.username === identifier);

const findUserInDatabase = async (identifier) =>
  Usuario.findOne({
    where: {
      estado: true,
      [Op.or]: [{ email: identifier }, { username: identifier }],
    },
  });

const login = async (req, res) => {
  const { email, username, password } = req.body;
  const identifier = email || username;

  if (!identifier || !password) {
    return res.status(400).json({ success: false, message: 'Usuario y contraseña son obligatorios' });
  }

  const user = isDatabaseReady() ? await findUserInDatabase(identifier) : findUserInMemory(identifier);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ success: false, message: 'Credenciales inválidas' });
  }

  if (isDatabaseReady()) {
    await user.update({ ultimo_acceso: new Date() });
  }

  return res.json({
    success: true,
    token: signToken(user),
    user: publicUser(user),
  });
};

const me = (req, res) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'No autenticado' });
  }

  return res.json({ success: true, user: req.user });
};

module.exports = {
  login,
  me,
};
