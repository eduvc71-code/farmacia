// backend/src/models/Proveedor.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Proveedor = sequelize.define('Proveedor', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nit: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: 'El NIT es obligatorio' }
      }
    },
    razon_social: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'La razón social es obligatoria' }
      }
    },
    nombre_comercial: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    direccion: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    telefono: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    telefono_secundario: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: true,
      validate: {
        isEmail: { msg: 'Email inválido' }
      }
    },
    contacto_principal: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    cargo_contacto: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    condiciones_pago: {
      type: DataTypes.ENUM('contado', 'credito_15', 'credito_30', 'credito_60', 'otro'),
      allowNull: false,
      defaultValue: 'contado'
    },
    dias_credito: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    limite_credito: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      defaultValue: 0.00
    },
    saldo_pendiente: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    categoria: {
      type: DataTypes.ENUM('distribuidor', 'laboratorio', 'mayorista', 'otro'),
      allowNull: true
    },
    registro_agemed: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    observaciones: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    estado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  }, {
    tableName: 'proveedores',
    timestamps: true,
    createdAt: 'fecha_creacion',
    updatedAt: 'fecha_actualizacion',
    indexes: [
      { fields: ['nit'] },
      { fields: ['razon_social'] },
      { fields: ['email'] },
      { fields: ['categoria'] },
      { fields: ['estado'] }
    ]
  });

  Proveedor.associate = (models) => {
    Proveedor.hasMany(models.OrdenCompra, { 
      foreignKey: 'proveedor_id', 
      as: 'ordenes_compra' 
    });
  };

  return Proveedor;
};