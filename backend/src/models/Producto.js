const { DataTypes } = require('sequelize');

module.exports = (sequelize) =>
  sequelize.define(
    'Producto',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      codigo_barras: {
        type: DataTypes.STRING(50),
        unique: true,
      },
      codigo_interno: {
        type: DataTypes.STRING(50),
        unique: true,
      },
      nombre: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      principio_activo: DataTypes.STRING(200),
      categoria_id: DataTypes.INTEGER,
      descripcion: DataTypes.TEXT,
      laboratorio: DataTypes.STRING(100),
      presentacion: DataTypes.STRING(100),
      ubicacion: DataTypes.STRING(100),
      precio_compra: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      precio_venta: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      stock_actual: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      stock_minimo: {
        type: DataTypes.INTEGER,
        defaultValue: 10,
      },
      lote: DataTypes.STRING(50),
      fecha_vencimiento: DataTypes.DATEONLY,
      requiere_receta: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      es_controlado: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      estado: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: 'productos',
      timestamps: true,
      createdAt: 'fecha_creacion',
      updatedAt: 'fecha_actualizacion',
    }
  );
