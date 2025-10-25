// index.js - Servidor Principal con CRUD Completo
'use strict';

require('dotenv').config();
const path = require('path');
const http = require('http');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const fs = require('fs');

// Configuración de base de datos
const { testConnection } = require('./config/database');
const { 
  sequelize, 
  Usuario, 
  Ticket, 
  Categoria, 
  Comentario, 
  Archivo, 
  HistorialTicket 
} = require('./models');

// Middlewares personalizados
const { errorHandler, notFoundHandler, asyncHandler } = require('./middleware/errorHandler');
const { verifyToken } = require('./middleware/auth.middleware');
const { authValidators, ticketValidators } = require('./middleware/validator');

// Servicios
const authService = require('./service/AuthService');

// Configuración del servidor
const PORT = process.env.PORT || 3000;
const app = express();

// ============================================
// CONFIGURACIÓN DE SEGURIDAD Y MIDDLEWARES
// ============================================

// Helmet para seguridad HTTP
if (process.env.HELMET_ENABLED !== 'false') {
  app.use(helmet());
}

// CORS
const corsOptions = {
  origin: '*', // En producción, cambiar a dominios específicos
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging de requests (solo en desarrollo)
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
  });
}

// Crear directorio de uploads si no existe
const uploadDir = process.env.UPLOAD_DIR || './uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log(`✅ Directorio de uploads creado: ${uploadDir}`);
}

// Servir archivos estáticos de uploads
app.use('/uploads', express.static(uploadDir));

// ============================================
// RUTAS PÚBLICAS (Sin autenticación)
// ============================================

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API Info endpoint
app.get('/api/info', (req, res) => {
  res.json({
    name: 'API de Gestión de Tickets',
    version: '1.0.0',
    description: 'Sistema completo de gestión de tickets de soporte',
    endpoints: {
      auth: [
        'POST /v1/auth/login',
        'GET /v1/auth/me'
      ],
      tickets: [
        'GET /v1/tickets',
        'POST /v1/tickets',
        'GET /v1/tickets/:id',
        'PUT /v1/tickets/:id',
        'DELETE /v1/tickets/:id'
      ],
      comentarios: [
        'GET /v1/tickets/:id/comentarios',
        'POST /v1/tickets/:id/comentarios'
      ],
      categorias: [
        'GET /v1/categorias'
      ]
    }
  });
});

// ============================================
// RUTAS DE AUTENTICACIÓN
// ============================================

// Login
app.post('/v1/auth/login', 
  authValidators.login,
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const resultado = await authService.login(email, password);
    res.json(resultado);
  })
);

// Obtener usuario actual
app.get('/v1/auth/me',
  verifyToken,
  asyncHandler(async (req, res) => {
    res.json({
      usuario: req.user,
      mensaje: 'Autenticación exitosa'
    });
  })
);

// ============================================
// RUTAS DE CATEGORÍAS
// ============================================

// Listar categorías
app.get('/v1/categorias',
  asyncHandler(async (req, res) => {
    const categorias = await Categoria.findAll({
      where: { activa: true },
      order: [['nombre', 'ASC']]
    });
    res.json(categorias);
  })
);

// ============================================
// RUTAS DE TICKETS (CRUD COMPLETO)
// ============================================

// Listar tickets
app.get('/v1/tickets',
  verifyToken,
  asyncHandler(async (req, res) => {
    const { estado, prioridad, categoria_id, asignado_a, solicitante_id } = req.query;
    const usuario = req.user;
    
    // Construir filtros
    const where = {};
    
    if (estado) where.estado = estado;
    if (prioridad) where.prioridad = prioridad;
    if (categoria_id) where.categoria_id = categoria_id;
    if (asignado_a) where.asignado_a = asignado_a;
    
    // Los clientes solo ven sus propios tickets
    if (usuario.rol === 'cliente') {
      where.solicitante_id = usuario.id;
    } else if (solicitante_id) {
      where.solicitante_id = solicitante_id;
    }
    
    const tickets = await Ticket.findAll({
      where,
      include: [
        { 
          model: Usuario, 
          as: 'solicitante',
          attributes: ['id', 'nombre', 'email', 'rol']
        },
        { 
          model: Usuario, 
          as: 'asignado',
          attributes: ['id', 'nombre', 'email', 'rol']
        },
        { 
          model: Categoria, 
          as: 'categoria',
          attributes: ['id', 'nombre', 'color']
        }
      ],
      order: [['fecha_creacion', 'DESC']]
    });
    
    res.json({
      total: tickets.length,
      tickets
    });
  })
);

// Obtener un ticket por ID
app.get('/v1/tickets/:id',
  verifyToken,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const usuario = req.user;
    
    const ticket = await Ticket.findByPk(id, {
      include: [
        { 
          model: Usuario, 
          as: 'solicitante',
          attributes: ['id', 'nombre', 'email', 'rol']
        },
        { 
          model: Usuario, 
          as: 'asignado',
          attributes: ['id', 'nombre', 'email', 'rol']
        },
        { 
          model: Categoria, 
          as: 'categoria'
        },
        {
          model: Comentario,
          as: 'comentarios',
          include: [
            {
              model: Usuario,
              as: 'autor',
              attributes: ['id', 'nombre', 'email', 'rol']
            }
          ],
          order: [['fecha_creacion', 'ASC']]
        }
      ]
    });
    
    if (!ticket) {
      return res.status(404).json({
        codigo: 'TICKET_NOT_FOUND',
        mensaje: 'Ticket no encontrado'
      });
    }
    
    // Verificar permisos
    if (usuario.rol === 'cliente' && ticket.solicitante_id !== usuario.id) {
      return res.status(403).json({
        codigo: 'FORBIDDEN',
        mensaje: 'No tienes permiso para ver este ticket'
      });
    }
    
    res.json(ticket);
  })
);

// Crear ticket
app.post('/v1/tickets',
  verifyToken,
  ticketValidators.create,
  asyncHandler(async (req, res) => {
    const { titulo, descripcion, prioridad, categoria_id } = req.body;
    const usuario = req.user;
    
    // Verificar que la categoría existe
    const categoria = await Categoria.findByPk(categoria_id);
    if (!categoria) {
      return res.status(400).json({
        codigo: 'INVALID_CATEGORY',
        mensaje: 'La categoría especificada no existe'
      });
    }
    
    // Generar ID único
    const nuevoId = await Ticket.generarId();
    
    // Crear ticket
    const ticket = await Ticket.create({
      id: nuevoId,
      titulo,
      descripcion,
      prioridad,
      categoria_id,
      solicitante_id: usuario.id,
      estado: 'abierto'
    });
    
    // Obtener ticket completo con relaciones
    const ticketCompleto = await Ticket.findByPk(ticket.id, {
      include: [
        { model: Usuario, as: 'solicitante', attributes: ['id', 'nombre', 'email'] },
        { model: Categoria, as: 'categoria' }
      ]
    });
    
    res.status(201).json({
      mensaje: 'Ticket creado exitosamente',
      ticket: ticketCompleto
    });
  })
);

// Actualizar ticket
app.put('/v1/tickets/:id',
  verifyToken,
  ticketValidators.update,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const usuario = req.user;
    const { titulo, descripcion, estado, prioridad, asignado_a, categoria_id } = req.body;
    
    const ticket = await Ticket.findByPk(id);
    
    if (!ticket) {
      return res.status(404).json({
        codigo: 'TICKET_NOT_FOUND',
        mensaje: 'Ticket no encontrado'
      });
    }
    
    // Verificar permisos
    const puedeModificar = ticket.puedeSerModificadoPor(usuario);
    if (!puedeModificar) {
      return res.status(403).json({
        codigo: 'FORBIDDEN',
        mensaje: 'No tienes permiso para modificar este ticket'
      });
    }
    
    // Los clientes solo pueden modificar título y descripción de tickets abiertos
    if (usuario.rol === 'cliente') {
      if (ticket.estado !== 'abierto') {
        return res.status(403).json({
          codigo: 'FORBIDDEN',
          mensaje: 'No puedes modificar un ticket cerrado'
        });
      }
      await ticket.update({ titulo, descripcion });
    } else {
      // Agentes y admins pueden modificar todo
      const actualizaciones = {};
      if (titulo) actualizaciones.titulo = titulo;
      if (descripcion) actualizaciones.descripcion = descripcion;
      if (estado) actualizaciones.estado = estado;
      if (prioridad) actualizaciones.prioridad = prioridad;
      if (asignado_a !== undefined) actualizaciones.asignado_a = asignado_a;
      if (categoria_id) actualizaciones.categoria_id = categoria_id;
      
      // Si se cierra el ticket, registrar fecha
      if (estado === 'cerrado') {
        actualizaciones.fecha_cierre = new Date();
      }
      
      await ticket.update(actualizaciones);
    }
    
    // Obtener ticket actualizado
    const ticketActualizado = await Ticket.findByPk(id, {
      include: [
        { model: Usuario, as: 'solicitante', attributes: ['id', 'nombre', 'email'] },
        { model: Usuario, as: 'asignado', attributes: ['id', 'nombre', 'email'] },
        { model: Categoria, as: 'categoria' }
      ]
    });
    
    res.json({
      mensaje: 'Ticket actualizado exitosamente',
      ticket: ticketActualizado
    });
  })
);

// Eliminar ticket
app.delete('/v1/tickets/:id',
  verifyToken,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const usuario = req.user;
    
    // Solo administradores pueden eliminar
    if (usuario.rol !== 'administrador') {
      return res.status(403).json({
        codigo: 'FORBIDDEN',
        mensaje: 'Solo los administradores pueden eliminar tickets'
      });
    }
    
    const ticket = await Ticket.findByPk(id);
    
    if (!ticket) {
      return res.status(404).json({
        codigo: 'TICKET_NOT_FOUND',
        mensaje: 'Ticket no encontrado'
      });
    }
    
    await ticket.destroy();
    
    res.json({
      mensaje: 'Ticket eliminado exitosamente'
    });
  })
);

// ============================================
// RUTAS DE COMENTARIOS
// ============================================

// Listar comentarios de un ticket
app.get('/v1/tickets/:id/comentarios',
  verifyToken,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const usuario = req.user;
    
    const ticket = await Ticket.findByPk(id);
    
    if (!ticket) {
      return res.status(404).json({
        codigo: 'TICKET_NOT_FOUND',
        mensaje: 'Ticket no encontrado'
      });
    }
    
    // Verificar permisos
    if (usuario.rol === 'cliente' && ticket.solicitante_id !== usuario.id) {
      return res.status(403).json({
        codigo: 'FORBIDDEN',
        mensaje: 'No tienes permiso para ver los comentarios de este ticket'
      });
    }
    
    const comentarios = await Comentario.findAll({
      where: { 
        ticket_id: id,
        // Los clientes no ven comentarios internos
        ...(usuario.rol === 'cliente' && { es_interno: false })
      },
      include: [
        {
          model: Usuario,
          as: 'autor',
          attributes: ['id', 'nombre', 'email', 'rol']
        }
      ],
      order: [['fecha_creacion', 'ASC']]
    });
    
    res.json({
      total: comentarios.length,
      comentarios
    });
  })
);

// Agregar comentario a un ticket
app.post('/v1/tickets/:id/comentarios',
  verifyToken,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { contenido, es_interno } = req.body;
    const usuario = req.user;
    
    if (!contenido || contenido.trim() === '') {
      return res.status(400).json({
        codigo: 'VALIDATION_ERROR',
        mensaje: 'El contenido del comentario es requerido'
      });
    }
    
    const ticket = await Ticket.findByPk(id);
    
    if (!ticket) {
      return res.status(404).json({
        codigo: 'TICKET_NOT_FOUND',
        mensaje: 'Ticket no encontrado'
      });
    }
    
    // Verificar permisos
    if (usuario.rol === 'cliente' && ticket.solicitante_id !== usuario.id) {
      return res.status(403).json({
        codigo: 'FORBIDDEN',
        mensaje: 'No tienes permiso para comentar en este ticket'
      });
    }
    
    // Solo agentes y admins pueden hacer comentarios internos
    const esInternoFinal = (usuario.rol !== 'cliente') && es_interno === true;
    
    // Generar ID
    const nuevoId = await Comentario.generarId();
    
    // Crear comentario
    const comentario = await Comentario.create({
      id: nuevoId,
      ticket_id: id,
      autor_id: usuario.id,
      contenido: contenido.trim(),
      es_interno: esInternoFinal
    });
    
    // Obtener comentario completo
    const comentarioCompleto = await Comentario.findByPk(comentario.id, {
      include: [
        {
          model: Usuario,
          as: 'autor',
          attributes: ['id', 'nombre', 'email', 'rol']
        }
      ]
    });
    
    res.status(201).json({
      mensaje: 'Comentario agregado exitosamente',
      comentario: comentarioCompleto
    });
  })
);

// ============================================
// MANEJO DE ERRORES
// ============================================

// Ruta no encontrada (404)
app.use(notFoundHandler);

// Manejador de errores global
app.use(errorHandler);

// ============================================
// INICIAR SERVIDOR
// ============================================

const server = http.createServer(app);

const startServer = async () => {
  try {
    // Probar conexión a la base de datos
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.error('❌ No se pudo conectar a la base de datos. Abortando inicio del servidor.');
      process.exit(1);
    }

    // Iniciar servidor HTTP
    server.listen(PORT, () => {
      console.log('\n╔════════════════════════════════════════════════╗');
      console.log('║                                                ║');
      console.log('║   🚀 API de Gestión de Tickets Iniciada       ║');
      console.log('║                                                ║');
      console.log('╚════════════════════════════════════════════════╝\n');
      console.log(`🌐 Servidor: http://localhost:${PORT}`);
      console.log(`💚 Health: http://localhost:${PORT}/health`);
      console.log(`📖 Info: http://localhost:${PORT}/api/info`);
      console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🗄️  Database: ${process.env.DB_NAME}@${process.env.DB_HOST}`);
      console.log('\n📍 ENDPOINTS DISPONIBLES:');
      console.log('\n   🔐 AUTENTICACIÓN:');
      console.log('   POST   /v1/auth/login');
      console.log('   GET    /v1/auth/me');
      console.log('\n   🎫 TICKETS:');
      console.log('   GET    /v1/tickets');
      console.log('   POST   /v1/tickets');
      console.log('   GET    /v1/tickets/:id');
      console.log('   PUT    /v1/tickets/:id');
      console.log('   DELETE /v1/tickets/:id');
      console.log('\n   💬 COMENTARIOS:');
      console.log('   GET    /v1/tickets/:id/comentarios');
      console.log('   POST   /v1/tickets/:id/comentarios');
      console.log('\n   📂 CATEGORÍAS:');
      console.log('   GET    /v1/categorias');
      console.log('\n✅ Presiona Ctrl+C para detener el servidor\n');
    });

  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

// Manejo de señales de cierre
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM recibido. Cerrando servidor...');
  server.close(() => {
    console.log('✅ Servidor cerrado correctamente');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\n👋 SIGINT recibido. Cerrando servidor...');
  server.close(() => {
    console.log('✅ Servidor cerrado correctamente');
    process.exit(0);
  });
});

// Iniciar el servidor
startServer();

module.exports = app;