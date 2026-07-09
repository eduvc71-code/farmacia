const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Venta = sequelize.define(
    'Venta',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      numero_venta: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true,
      },
      fecha_venta: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      cliente_id: DataTypes.INTEGER,
      usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      subtotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      descuento: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0,
      },
      iva: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      metodo_pago: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      estado: {
        type: DataTypes.ENUM('completada', 'anulada', 'devuelta'),
        defaultValue: 'completada',
      },
      observaciones: DataTypes.TEXT,
    },
    {
      tableName: 'ventas',
      timestamps: false,
    }
  );

  Venta.associate = (models) => {
    Venta.belongsTo(models.Cliente, { foreignKey: 'cliente_id', as: 'cliente' });
    Venta.belongsTo(models.Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
    Venta.hasMany(models.DetalleVenta, { foreignKey: 'venta_id', as: 'detalles' });
    Venta.hasOne(models.Factura, { foreignKey: 'venta_id', as: 'factura' });
  };

  return Venta;
};
