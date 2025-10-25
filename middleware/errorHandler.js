// middleware/errorHandler.js

/**
 * Middleware para manejo centralizado de errores
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Error de validación de Sequelize
  if (err.name === 'SequelizeValidationError') {
    const detalles = err.errors.map(e => e.message);
    return res.status(400).json({
      codigo: 'VALIDATION_ERROR',
      mensaje: 'Error de validación de datos',
      detalles,
      timestamp: new Date().toISOString(),
      path: req.path
    });
  }

  // Error de clave única (duplicate entry)
  if (err.name === 'SequelizeUniqueConstraintError') {
    const campo = err.errors[0].path;
    return res.status(400).json({
      codigo: 'DUPLICATE_ENTRY',
      mensaje: `El valor del campo '${campo}' ya existe en el sistema`,
      detalles: [err.errors[0].message],
      timestamp: new Date().toISOString(),
      path: req.path
    });
  }

  // Error de clave foránea
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      codigo: 'FOREIGN_KEY_ERROR',
      mensaje: 'Error de integridad referencial',
      detalles: ['El recurso relacionado no existe o no puede ser eliminado'],
      timestamp: new Date().toISOString(),
      path: req.path
    });
  }

  // Error de conexión a BD
  if (err.name === 'SequelizeConnectionError') {
    return res.status(503).json({
      codigo: 'DATABASE_CONNECTION_ERROR',
      mensaje: 'Error de conexión con la base de datos',
      timestamp: new Date().toISOString(),
      path: req.path
    });
  }

  // Error de timeout de BD
  if (err.name === 'SequelizeConnectionTimedOutError') {
    return res.status(504).json({
      codigo: 'DATABASE_TIMEOUT',
      mensaje: 'Tiempo de espera de la base de datos agotado',
      timestamp: new Date().toISOString(),
      path: req.path
    });
  }

  // Error de sintaxis SQL
  if (err.name === 'SequelizeDatabaseError') {
    return res.status(500).json({
      codigo: 'DATABASE_ERROR',
      mensaje: 'Error en la base de datos',
      timestamp: new Date().toISOString(),
      path: req.path
    });
  }

  // Error personalizado de la aplicación
  if (err.isOperational) {
    return res.status(err.statusCode || 500).json({
      codigo: err.codigo || 'OPERATIONAL_ERROR',
      mensaje: err.mensaje || err.message,
      detalles: err.detalles || [],
      timestamp: new Date().toISOString(),
      path: req.path
    });
  }

  // Error de multer (archivos)
  if (err.name === 'MulterError') {
    let mensaje = 'Error al subir archivo';
    if (err.code === 'LIMIT_FILE_SIZE') {
      mensaje = 'El archivo excede el tamaño máximo permitido';
    } else if (err.code === 'LIMIT_FILE_COUNT') {
      mensaje = 'Excede el número máximo de archivos permitidos';
    } else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      mensaje = 'Campo de archivo inesperado';
    }

    return res.status(400).json({
      codigo: 'FILE_UPLOAD_ERROR',
      mensaje,
      detalles: [err.message],
      timestamp: new Date().toISOString(),
      path: req.path
    });
  }

  // Error genérico del servidor
  const statusCode = err.statusCode || 500;
  const mensaje = process.env.NODE_ENV === 'production' 
    ? 'Error interno del servidor' 
    : err.message;

  res.status(statusCode).json({
    codigo: 'INTERNAL_SERVER_ERROR',
    mensaje,
    timestamp: new Date().toISOString(),
    path: req.path,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

/**
 * Middleware para rutas no encontradas (404)
 */
const notFoundHandler = (req, res) => {
  res.status(404).json({
    codigo: 'NOT_FOUND',
    mensaje: `Ruta no encontrada: ${req.method} ${req.path}`,
    timestamp: new Date().toISOString(),
    path: req.path
  });
};

/**
 * Clase para errores operacionales personalizados
 */
class AppError extends Error {
  constructor(mensaje, statusCode = 500, codigo = 'APP_ERROR', detalles = []) {
    super(mensaje);
    this.statusCode = statusCode;
    this.codigo = codigo;
    this.detalles = detalles;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Wrapper para funciones async para capturar errores
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = {
  errorHandler,
  notFoundHandler,
  AppError,
  asyncHandler
};