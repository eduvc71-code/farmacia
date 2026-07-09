const bcrypt = require('bcrypt');
const sequelize = require('../config/database');
const Usuario = require('./Usuario');
const Producto = require('./Producto');
const Venta = require('./Venta');
const Cliente = require('./Cliente');

const models = {
  Usuario,
  Producto,
  Venta,
  Cliente,
};

Object.values(models).forEach((model) => {
  if (typeof model.associate === 'function') {
    model.associate(models);
  }
});

let databaseReady = false;

const seedAdminUser = async () => {
  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 10);

  await Usuario.findOrCreate({
    where: { username: process.env.ADMIN_USERNAME || 'admin' },
    defaults: {
      nombre: 'Administrador',
      username: process.env.ADMIN_USERNAME || 'admin',
      email: process.env.ADMIN_EMAIL || 'admin@farmacia.com',
      password_hash: passwordHash,
      rol: 'admin',
      estado: true,
    },
  });
};

const initializeDatabase = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    await seedAdminUser();
    databaseReady = true;
    console.log('Base de datos conectada');
  } catch (error) {
    databaseReady = false;
    console.warn(`Base de datos no disponible, usando datos en memoria: ${error.message}`);
  }
};

const isDatabaseReady = () => databaseReady;

module.exports = {
  sequelize,
  Usuario,
  Producto,
  Venta,
  Cliente,
  initializeDatabase,
  isDatabaseReady,
};
