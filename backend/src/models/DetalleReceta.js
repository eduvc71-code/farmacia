// backend/src/models/DetalleReceta.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const DetalleReceta = sequelize.define('DetalleReceta', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    receta_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'recetas',
        key: 'id'
      }
    },
    producto_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'productos',
        key: 'id'
      }
    },
    cantidad_prescrita: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1
      }
    },
    cantidad_dispensada: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    dosis: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    frecuencia: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    duracion_tratamiento: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    indicaciones: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    dispensado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    fecha_dispensacion: {
      type: DataTypes.DATE,
      allowNull: true
    },
    venta_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'ventas',
        key: 'id'
      }
    },
    usuario_dispensador: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'usuarios',
        key: 'id'
      }
    }
  }, {
    tableName: 'detalles_recetas',
    timestamps: true,
    createdAt: 'fecha_creacion',
    updatedAt: 'fecha_actualizacion',
    indexes: [
      { fields: ['receta_id'] },
      { fields: ['producto_id'] },
      { fields: ['venta_id'] },
      { fields: ['dispensado'] }
    ]
  });

  DetalleReceta.associate = (models) => {
    DetalleReceta.belongsTo(models.Receta, { 
      foreignKey: 'receta_id', 
      as: 'receta' 
    });
    DetalleReceta.belongsTo(models.Producto, { 
      foreignKey: 'producto_id', 
      as: 'producto' 
    });
    DetalleReceta.belongsTo(models.Venta, { 
      foreignKey: 'venta_id', 
      as: 'venta' 
    });
    DetalleReceta.belongsTo(models.Usuario, { 
      foreignKey: 'usuario_dispensador', 
      as: 'usuario' 
    });
  };

  return DetalleReceta;
};