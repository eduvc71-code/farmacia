const bcrypt = require('bcrypt');
const { Sequelize } = require('sequelize');
const config = require('../config/config');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, {
  host: dbConfig.host,
  port: dbConfig.port,
  dialect: dbConfig.dialect,
  logging: dbConfig.logging || false,
  pool: {
    max: 5,
    min: 0,
    acquire: Number(process.env.DB_ACQUIRE_TIMEOUT || 3000),
    idle: 10000,
  },
  dialectOptions: {
    connectTimeout: Number(process.env.DB_CONNECT_TIMEOUT || 3000),
  },
});

const Usuario = require('./Usuario')(sequelize);
const Producto = require('./Producto')(sequelize);
const Venta = require('./Venta')(sequelize);
const Cliente = require('./Cliente')(sequelize);
const Factura = require('./Factura')(sequelize);
const Proveedor = require('./Proveedor')(sequelize);
const OrdenCompra = require('./OrdenCompra')(sequelize);
const DetalleOrdenCompra = require('./DetalleOrdenCompra')(sequelize);
const Receta = require('./Receta')(sequelize);
const DetalleReceta = require('./DetalleReceta')(sequelize);
const MovimientoInventario = require('./MovimientoInventario')(sequelize);
const DetalleVenta = require('./DetalleVenta')(sequelize);
const Configuracion = require('./Configuracion')(sequelize);

let databaseReady = false;

const models = {
  Usuario,
  Producto,
  Venta,
  Cliente,
  Factura,
  Proveedor,
  OrdenCompra,
  DetalleOrdenCompra,
  Receta,
  DetalleReceta,
  MovimientoInventario,
  DetalleVenta,
  Configuracion,
  sequelize,
  Sequelize,
};

Object.keys(models).forEach((modelName) => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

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
  ...models,
  initializeDatabase,
  isDatabaseReady,
};
