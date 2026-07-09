// backend/src/models/MovimientoInventario.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const MovimientoInventario = sequelize.define('MovimientoInventario', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    producto_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'productos',
        key: 'id'
      }
    },
    tipo_movimiento: {
      type: DataTypes.ENUM('entrada', 'salida', 'ajuste_positivo', 'ajuste_negativo', 'merma', 'devolucion_cliente', 'devolucion_proveedor', 'transferencia'),
      allowNull: false
    },
    cantidad: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1
      }
    },
    stock_anterior: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    stock_nuevo: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    costo_unitario: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    referencia_tipo: {
      type: DataTypes.ENUM('venta', 'orden_compra', 'ajuste_manual', 'devolucion', 'merma', 'inventario_fisico', 'otro'),
      allowNull: true
    },
    referencia_id: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    lote: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'usuarios',
        key: 'id'
      }
    },
    motivo: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    fecha: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'movimientos_inventario',
    timestamps: false,
    indexes: [
      { fields: ['producto_id'] },
      { fields: ['tipo_movimiento'] },
      { fields: ['fecha'] },
      { fields: ['usuario_id'] },
      { fields: ['referencia_tipo', 'referencia_id'] }
    ]
  });

  MovimientoInventario.associate = (models) => {
    MovimientoInventario.belongsTo(models.Producto, { 
      foreignKey: 'producto_id', 
      as: 'producto' 
    });
    MovimientoInventario.belongsTo(models.Usuario, { 
      foreignKey: 'usuario_id', 
      as: 'usuario' 
    });
  };

  return MovimientoInventario;
};