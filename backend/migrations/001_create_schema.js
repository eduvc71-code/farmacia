const fs = require('fs');
const path = require('path');

module.exports = {
  async up(queryInterface) {
    const sql = fs.readFileSync(path.join(__dirname, '001_create_schema.sql'), 'utf8');
    await queryInterface.sequelize.query(sql);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(`
      DROP TABLE IF EXISTS configuracion CASCADE;
      DROP TABLE IF EXISTS logs_sistema CASCADE;
      DROP TABLE IF EXISTS movimientos_inventario CASCADE;
      DROP TABLE IF EXISTS detalle_recetas CASCADE;
      DROP TABLE IF EXISTS recetas CASCADE;
      DROP TABLE IF EXISTS detalle_ordenes_compra CASCADE;
      DROP TABLE IF EXISTS ordenes_compra CASCADE;
      DROP TABLE IF EXISTS proveedores CASCADE;
      DROP TABLE IF EXISTS facturas CASCADE;
      DROP TABLE IF EXISTS detalle_ventas CASCADE;
      DROP TABLE IF EXISTS ventas CASCADE;
      DROP TABLE IF EXISTS clientes CASCADE;
      DROP TABLE IF EXISTS productos CASCADE;
      DROP TABLE IF EXISTS categorias CASCADE;
      DROP TABLE IF EXISTS usuarios CASCADE;
    `);
  },
};
