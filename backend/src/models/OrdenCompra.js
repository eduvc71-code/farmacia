// backend/src/models/OrdenCompra.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const OrdenCompra = sequelize.define('OrdenCompra', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    numero_orden: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true
    },
    proveedor_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'proveedores',
        key: 'id'
      }
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'usuarios',
        key: 'id'
      }
    },
    fecha_orden: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    fecha_estimada_entrega: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    fecha_recepcion: {
      type: DataTypes.DATE,
      allowNull: true
    },
    numero_factura_proveedor: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    subtotal: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    descuento: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    iva: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    estado: {
      type: DataTypes.ENUM('borrador', 'pendiente', 'parcial', 'recibida', 'cancelada'),
      allowNull: false,
      defaultValue: 'borrador'
    },
    estado_pago: {
      type: DataTypes.ENUM('pendiente', 'pagado_parcial', 'pagado'),
      allowNull: false,
      defaultValue: 'pendiente'
    },
    monto_pagado: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    fecha_pago: {
      type: DataTypes.DATE,
      allowNull: true
    },
    metodo_pago: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    observaciones: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'ordenes_compra',
    timestamps: true,
    createdAt: 'fecha_creacion',
    updatedAt: 'fecha_actualizacion',
    indexes: [
      { fields: ['numero_orden'] },
      { fields: ['proveedor_id'] },
      { fields: ['fecha_orden'] },
      { fields: ['estado'] },
      { fields: ['estado_pago'] }
    ]
  });

  OrdenCompra.associate = (models) => {
    OrdenCompra.belongsTo(models.Proveedor, { 
      foreignKey: 'proveedor_id', 
      as: 'proveedor' 
    });
    OrdenCompra.belongsTo(models.Usuario, { 
      foreignKey: 'usuario_id', 
      as: 'usuario' 
    });
    OrdenCompra.hasMany(models.DetalleOrdenCompra, { 
      foreignKey: 'orden_id', 
      as: 'detalles' 
    });
  };

  return OrdenCompra;
};