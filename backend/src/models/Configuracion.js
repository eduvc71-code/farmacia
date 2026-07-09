// backend/src/models/Configuracion.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Configuracion = sequelize.define('Configuracion', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    clave: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true
    },
    valor: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    tipo: {
      type: DataTypes.ENUM('string', 'number', 'boolean', 'json'),
      allowNull: false,
      defaultValue: 'string'
    },
    categoria: {
      type: DataTypes.ENUM('general', 'facturacion', 'inventario', 'impuestos', 'sistema', 'siat'),
      allowNull: false,
      defaultValue: 'general'
    },
    descripcion: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    editable: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    usuario_modificacion: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'usuarios',
        key: 'id'
      }
    }
  }, {
    tableName: 'configuraciones',
    timestamps: true,
    createdAt: 'fecha_creacion',
    updatedAt: 'fecha_actualizacion',
    indexes: [
      { fields: ['clave'] },
      { fields: ['categoria'] }
    ]
  });

  Configuracion.associate = (models) => {
    Configuracion.belongsTo(models.Usuario, { 
      foreignKey: 'usuario_modificacion', 
      as: 'usuario' 
    });
  };

  return Configuracion;
};