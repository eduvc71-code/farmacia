const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Factura = sequelize.define(
    'Factura',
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
      cliente_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'clientes',
          key: 'id',
        },
      },
      numero_factura: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
      },
      autorizacion_numero: DataTypes.STRING(50),
      codigo_control: DataTypes.STRING(100),
      cuFD: DataTypes.STRING(100),
      fecha_emision: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      nit_cliente: DataTypes.STRING(20),
      razon_social_cliente: DataTypes.STRING(200),
      total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      estado_siat: {
        type: DataTypes.STRING(20),
        defaultValue: 'pendiente',
      },
      xml_dte: DataTypes.TEXT,
      cuf: DataTypes.STRING(100),
      fecha_envio_siat: DataTypes.DATE,
    },
    {
      tableName: 'facturas',
      timestamps: false,
      indexes: [{ fields: ['numero_factura'] }, { fields: ['venta_id'] }, { fields: ['cliente_id'] }],
    }
  );

  Factura.associate = (models) => {
    Factura.belongsTo(models.Venta, { foreignKey: 'venta_id', as: 'venta' });
    Factura.belongsTo(models.Cliente, { foreignKey: 'cliente_id', as: 'cliente' });
  };

  return Factura;
};
