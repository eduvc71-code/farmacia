const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Cliente = sequelize.define(
    'Cliente',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      tipo_documento: {
        type: DataTypes.ENUM('CI', 'NIT', 'NINGUNO'),
        allowNull: false,
        defaultValue: 'NINGUNO',
        validate: {
          isIn: [['CI', 'NIT', 'NINGUNO']],
        },
      },
      numero_documento: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      nombre_razon_social: {
        type: DataTypes.STRING(200),
        allowNull: false,
        validate: {
          notEmpty: { msg: 'El nombre es obligatorio' },
        },
      },
      direccion: {
        type: DataTypes.STRING(200),
        allowNull: true,
      },
      telefono: {
        type: DataTypes.STRING(20),
        allowNull: true,
        validate: {
          is: {
            args: /^[0-9+\-\s()]*$/,
            msg: 'Telefono invalido',
          },
        },
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: true,
        validate: {
          isEmail: { msg: 'Email invalido' },
        },
      },
      tipo_cliente: {
        type: DataTypes.ENUM('normal', 'frecuente', 'empresa', 'descuento_especial'),
        allowNull: false,
        defaultValue: 'normal',
      },
      puntos_fidelidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: {
          min: 0,
        },
      },
      descuento_porcentaje: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 0.0,
        validate: {
          min: 0,
          max: 100,
        },
      },
      fecha_nacimiento: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      observaciones: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      estado: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
    },
    {
      tableName: 'clientes',
      timestamps: true,
      createdAt: 'fecha_creacion',
      updatedAt: 'fecha_actualizacion',
      indexes: [
        { fields: ['numero_documento'] },
        { fields: ['nombre_razon_social'] },
        { fields: ['telefono'] },
        { fields: ['tipo_cliente'] },
        { fields: ['estado'] },
      ],
    }
  );

  Cliente.associate = (models) => {
    Cliente.hasMany(models.Venta, { foreignKey: 'cliente_id', as: 'ventas' });
    Cliente.hasMany(models.Factura, { foreignKey: 'cliente_id', as: 'facturas' });
    Cliente.hasMany(models.Receta, { foreignKey: 'paciente_id', as: 'recetas' });
  };

  return Cliente;
};
