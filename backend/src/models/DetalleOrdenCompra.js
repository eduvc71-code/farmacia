const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const DetalleOrdenCompra = sequelize.define(
    'DetalleOrdenCompra',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      orden_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'ordenes_compra',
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
      subtotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      tableName: 'detalles_ordenes_compra',
      timestamps: false,
      indexes: [{ fields: ['orden_id'] }, { fields: ['producto_id'] }],
    }
  );

  DetalleOrdenCompra.associate = (models) => {
    DetalleOrdenCompra.belongsTo(models.OrdenCompra, { foreignKey: 'orden_id', as: 'orden' });
    DetalleOrdenCompra.belongsTo(models.Producto, { foreignKey: 'producto_id', as: 'producto' });
  };

  return DetalleOrdenCompra;
};
