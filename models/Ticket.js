// models/Ticket.js
const { DataTypes } = require('sequelize');

// IMPORTANTE: Recibimos sequelize como parámetro
module.exports = (sequelize) => {
  const Ticket = sequelize.define('tickets', {
    id: {
      type: DataTypes.STRING(50),
      primaryKey: true,
      allowNull: false
    },
    titulo: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'El título no puede estar vacío' },
        len: {
          args: [5, 200],
          msg: 'El título debe tener entre 5 y 200 caracteres'
        }
      }
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'La descripción no puede estar vacía' },
        len: {
          args: [10, 5000],
          msg: 'La descripción debe tener entre 10 y 5000 caracteres'
        }
      }
    },
    estado: {
      type: DataTypes.ENUM('abierto', 'en_progreso', 'resuelto', 'cerrado'),
      allowNull: false,
      defaultValue: 'abierto',
      validate: {
        isIn: {
          args: [['abierto', 'en_progreso', 'resuelto', 'cerrado']],
          msg: 'Estado inválido'
        }
      }
    },
    prioridad: {
      type: DataTypes.ENUM('baja', 'media', 'alta', 'urgente'),
      allowNull: false,
      validate: {
        isIn: {
          args: [['baja', 'media', 'alta', 'urgente']],
          msg: 'Prioridad inválida'
        }
      }
    },
    categoria_id: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'categoria_id',
      references: {
        model: 'categorias',
        key: 'id'
      }
    },
    solicitante_id: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'solicitante_id',
      references: {
        model: 'usuarios',
        key: 'id'
      }
    },
    asignado_a: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'asignado_a',
      references: {
        model: 'usuarios',
        key: 'id'
      }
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
    },
    fecha_cierre: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'fecha_cierre'
    }
  }, {
    tableName: 'tickets',
    timestamps: false,
    hooks: {
      beforeUpdate: (ticket) => {
        ticket.fecha_actualizacion = new Date();
      }
    }
  });

  /**
   * Método estático para generar nuevo ID
   */
  Ticket.generarId = async function() {
    const ultimoTicket = await Ticket.findOne({
      order: [['id', 'DESC']]
    });

    if (!ultimoTicket) {
      return 'TKT-001234';
    }

    const ultimoNumero = parseInt(ultimoTicket.id.split('-')[1]);
    const nuevoNumero = ultimoNumero + 1;
    return `TKT-${String(nuevoNumero).padStart(6, '0')}`;
  };

  /**
   * Método de instancia para verificar si puede ser modificado por un usuario
   */
  Ticket.prototype.puedeSerModificadoPor = function(usuario) {
    // Los administradores pueden modificar cualquier ticket
    if (usuario.rol === 'administrador') {
      return true;
    }

    // Los agentes pueden modificar tickets asignados a ellos
    if (usuario.rol === 'agente' && this.asignado_a === usuario.id) {
      return true;
    }

    // Los clientes solo pueden modificar sus propios tickets si están abiertos
    if (usuario.rol === 'cliente' && this.solicitante_id === usuario.id && this.estado === 'abierto') {
      return true;
    }

    return false;
  };

  return Ticket;
};