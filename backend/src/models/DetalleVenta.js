const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const DetalleVenta = sequelize.define(
    'DetalleVenta',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      venta_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'ventas',
          key: 'id',
        },
      },
      producto_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'productos',
          key: 'id',
        },
      },
      cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 1,
        },
      },
      precio_unitario: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      descuento: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      subtotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      tableName: 'detalles_ventas',
      timestamps: false,
      indexes: [{ fields: ['venta_id'] }, { fields: ['producto_id'] }],
    }
  );

  DetalleVenta.associate = (models) => {
    DetalleVenta.belongsTo(models.Venta, { foreignKey: 'venta_id', as: 'venta' });
    DetalleVenta.belongsTo(models.Producto, { foreignKey: 'producto_id', as: 'producto' });
  };

  return DetalleVenta;
};
