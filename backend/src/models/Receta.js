// backend/src/models/Receta.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Receta = sequelize.define('Receta', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    numero_receta: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true
    },
    paciente_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'clientes',
        key: 'id'
      }
    },
    paciente_nombre: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    paciente_ci: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    paciente_edad: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: 0,
        max: 150
      }
    },
    paciente_telefono: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    medico_nombre: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    medico_matricula: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    medico_especialidad: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    fecha_receta: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    fecha_vencimiento_receta: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    diagnostico: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    indicaciones_generales: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    imagen_receta: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    tipo_receta: {
      type: DataTypes.ENUM('simple', 'controlado', 'estupefaciente', 'psicotropo'),
      allowNull: false,
      defaultValue: 'simple'
    },
    estado: {
      type: DataTypes.ENUM('vigente', 'parcial', 'completada', 'vencida', 'anulada'),
      allowNull: false,
      defaultValue: 'vigente'
    },
    usuario_registro: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'usuarios',
        key: 'id'
      }
    },
    observaciones: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'recetas',
    timestamps: true,
    createdAt: 'fecha_creacion',
    updatedAt: 'fecha_actualizacion',
    indexes: [
      { fields: ['numero_receta'] },
      { fields: ['paciente_id'] },
      { fields: ['paciente_ci'] },
      { fields: ['medico_matricula'] },
      { fields: ['fecha_receta'] },
      { fields: ['estado'] },
      { fields: ['tipo_receta'] }
    ]
  });

  Receta.associate = (models) => {
    Receta.belongsTo(models.Cliente, { 
      foreignKey: 'paciente_id', 
      as: 'paciente' 
    });
    Receta.belongsTo(models.Usuario, { 
      foreignKey: 'usuario_registro', 
      as: 'usuario' 
    });
    Receta.hasMany(models.DetalleReceta, { 
      foreignKey: 'receta_id', 
      as: 'detalles' 
    });
  };

  return Receta;
};