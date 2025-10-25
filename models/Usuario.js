// models/Usuario.js
const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

// IMPORTANTE: Recibimos sequelize como parámetro
module.exports = (sequelize) => {
  const Usuario = sequelize.define('usuarios', {
    id: {
      type: DataTypes.STRING(50),
      primaryKey: true,
      allowNull: false
    },
    nombre: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'El nombre no puede estar vacío' },
        len: {
          args: [3, 200],
          msg: 'El nombre debe tener entre 3 y 200 caracteres'
        }
      }
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: {
        msg: 'Este email ya está registrado'
      },
      validate: {
        isEmail: { msg: 'Debe ser un email válido' }
      }
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'password_hash'
    },
    rol: {
      type: DataTypes.ENUM('cliente', 'agente', 'administrador'),
      allowNull: false,
      validate: {
        isIn: {
          args: [['cliente', 'agente', 'administrador']],
          msg: 'Rol inválido'
        }
      }
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    fecha_creacion: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: 'fecha_creacion'
    },
    fecha_actualizacion: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: 'fecha_actualizacion'
    }
  }, {
    tableName: 'usuarios',
    timestamps: false,
    hooks: {
      beforeUpdate: (usuario) => {
        usuario.fecha_actualizacion = new Date();
      }
    }
  });

  /**
   * Método de instancia para verificar contraseña
   */
  Usuario.prototype.verificarPassword = async function(password) {
    return await bcrypt.compare(password, this.password_hash);
  };

  /**
   * Método de instancia para obtener datos públicos del usuario
   */
  Usuario.prototype.toJSON = function() {
    const values = { ...this.get() };
    delete values.password_hash;
    return values;
  };

  /**
   * Método estático para hashear contraseña
   */
  Usuario.hashPassword = async function(password) {
    return await bcrypt.hash(password, 10);
  };

  /**
   * Método estático para generar nuevo ID
   */
  Usuario.generarId = async function() {
    const ultimoUsuario = await Usuario.findOne({
      order: [['id', 'DESC']]
    });

    if (!ultimoUsuario) {
      return 'USR-001';
    }

    const ultimoNumero = parseInt(ultimoUsuario.id.split('-')[1]);
    const nuevoNumero = ultimoNumero + 1;
    return `USR-${String(nuevoNumero).padStart(3, '0')}`;
  };

  return Usuario;
};