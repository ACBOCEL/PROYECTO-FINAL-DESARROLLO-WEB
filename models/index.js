// models/index.js
const { sequelize, Sequelize } = require('../config/database');
const { DataTypes } = Sequelize;

// ============================================
// IMPORTAR Y DEFINIR MODELOS
// ============================================

// Importar modelos (ahora son funciones que reciben sequelize)
const Usuario = require('./Usuario')(sequelize);
const Ticket = require('./Ticket')(sequelize);

// ============================================
// DEFINIR OTROS MODELOS DIRECTAMENTE
// ============================================

// Modelo Categoria
const Categoria = sequelize.define('categorias', {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true,
    allowNull: false
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El nombre no puede estar vacío' },
      len: {
        args: [3, 100],
        msg: 'El nombre debe tener entre 3 y 100 caracteres'
      }
    }
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  color: {
    type: DataTypes.STRING(7),
    defaultValue: '#666666',
    validate: {
      is: {
        args: /^#[0-9A-Fa-f]{6}$/,
        msg: 'El color debe ser un código hexadecimal válido'
      }
    }
  },
  activa: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  fecha_creacion: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'fecha_creacion'
  }
}, {
  tableName: 'categorias',
  timestamps: false
});

Categoria.generarId = async function() {
  const ultimaCategoria = await Categoria.findOne({
    order: [['id', 'DESC']]
  });
  if (!ultimaCategoria) return 'CAT-001';
  const ultimoNumero = parseInt(ultimaCategoria.id.split('-')[1]);
  const nuevoNumero = ultimoNumero + 1;
  return `CAT-${String(nuevoNumero).padStart(3, '0')}`;
};

// Modelo Comentario
const Comentario = sequelize.define('comentarios', {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true,
    allowNull: false
  },
  ticket_id: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'ticket_id',
    references: {
      model: 'tickets',
      key: 'id'
    }
  },
  autor_id: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'autor_id',
    references: {
      model: 'usuarios',
      key: 'id'
    }
  },
  contenido: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El contenido no puede estar vacío' }
    }
  },
  es_interno: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'es_interno'
  },
  fecha_creacion: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'fecha_creacion'
  }
}, {
  tableName: 'comentarios',
  timestamps: false
});

Comentario.generarId = async function() {
  const ultimoComentario = await Comentario.findOne({
    order: [['id', 'DESC']]
  });
  if (!ultimoComentario) return 'COM-001';
  const ultimoNumero = parseInt(ultimoComentario.id.split('-')[1]);
  const nuevoNumero = ultimoNumero + 1;
  return `COM-${String(nuevoNumero).padStart(3, '0')}`;
};

// Modelo Archivo
const Archivo = sequelize.define('archivos_adjuntos', {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true,
    allowNull: false
  },
  ticket_id: {
    type: DataTypes.STRING(50),
    allowNull: true,
    field: 'ticket_id',
    references: {
      model: 'tickets',
      key: 'id'
    }
  },
  comentario_id: {
    type: DataTypes.STRING(50),
    allowNull: true,
    field: 'comentario_id',
    references: {
      model: 'comentarios',
      key: 'id'
    }
  },
  nombre_archivo: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'nombre_archivo'
  },
  tipo_mime: {
    type: DataTypes.STRING(100),
    field: 'tipo_mime'
  },
  tamano_bytes: {
    type: DataTypes.INTEGER,
    field: 'tamano_bytes'
  },
  url_almacenamiento: {
    type: DataTypes.TEXT,
    allowNull: false,
    field: 'url_almacenamiento'
  },
  fecha_subida: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'fecha_subida'
  }
}, {
  tableName: 'archivos_adjuntos',
  timestamps: false
});

Archivo.generarId = async function() {
  const ultimoArchivo = await Archivo.findOne({
    order: [['id', 'DESC']]
  });
  if (!ultimoArchivo) return 'FILE-001';
  const ultimoNumero = parseInt(ultimoArchivo.id.split('-')[1]);
  const nuevoNumero = ultimoNumero + 1;
  return `FILE-${String(nuevoNumero).padStart(3, '0')}`;
};

// Modelo HistorialTicket
const HistorialTicket = sequelize.define('historial_tickets', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  ticket_id: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'ticket_id',
    references: {
      model: 'tickets',
      key: 'id'
    }
  },
  usuario_id: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'usuario_id',
    references: {
      model: 'usuarios',
      key: 'id'
    }
  },
  accion: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  campo_modificado: {
    type: DataTypes.STRING(100),
    allowNull: true,
    field: 'campo_modificado'
  },
  valor_anterior: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'valor_anterior'
  },
  valor_nuevo: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'valor_nuevo'
  },
  fecha_cambio: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'fecha_cambio'
  }
}, {
  tableName: 'historial_tickets',
  timestamps: false
});

// ============================================
// DEFINIR RELACIONES
// ============================================

// Usuario - Tickets (como solicitante)
Usuario.hasMany(Ticket, {
  foreignKey: 'solicitante_id',
  as: 'ticketsSolicitados'
});
Ticket.belongsTo(Usuario, {
  foreignKey: 'solicitante_id',
  as: 'solicitante'
});

// Usuario - Tickets (como asignado)
Usuario.hasMany(Ticket, {
  foreignKey: 'asignado_a',
  as: 'ticketsAsignados'
});
Ticket.belongsTo(Usuario, {
  foreignKey: 'asignado_a',
  as: 'asignado'
});

// Categoria - Tickets
Categoria.hasMany(Ticket, {
  foreignKey: 'categoria_id',
  as: 'tickets'
});
Ticket.belongsTo(Categoria, {
  foreignKey: 'categoria_id',
  as: 'categoria'
});

// Ticket - Comentarios
Ticket.hasMany(Comentario, {
  foreignKey: 'ticket_id',
  as: 'comentarios'
});
Comentario.belongsTo(Ticket, {
  foreignKey: 'ticket_id',
  as: 'ticket'
});

// Usuario - Comentarios
Usuario.hasMany(Comentario, {
  foreignKey: 'autor_id',
  as: 'comentarios'
});
Comentario.belongsTo(Usuario, {
  foreignKey: 'autor_id',
  as: 'autor'
});

// Ticket - Archivos
Ticket.hasMany(Archivo, {
  foreignKey: 'ticket_id',
  as: 'archivos'
});
Archivo.belongsTo(Ticket, {
  foreignKey: 'ticket_id',
  as: 'ticket'
});

// Comentario - Archivos
Comentario.hasMany(Archivo, {
  foreignKey: 'comentario_id',
  as: 'archivos'
});
Archivo.belongsTo(Comentario, {
  foreignKey: 'comentario_id',
  as: 'comentario'
});

// Ticket - Historial
Ticket.hasMany(HistorialTicket, {
  foreignKey: 'ticket_id',
  as: 'historial'
});
HistorialTicket.belongsTo(Ticket, {
  foreignKey: 'ticket_id',
  as: 'ticket'
});

// Usuario - Historial
Usuario.hasMany(HistorialTicket, {
  foreignKey: 'usuario_id',
  as: 'historialAcciones'
});
HistorialTicket.belongsTo(Usuario, {
  foreignKey: 'usuario_id',
  as: 'usuario'
});

// ============================================
// EXPORTAR MODELOS Y SEQUELIZE
// ============================================

module.exports = {
  sequelize,
  Sequelize,
  Usuario,
  Ticket,
  Categoria,
  Comentario,
  Archivo,
  HistorialTicket
};