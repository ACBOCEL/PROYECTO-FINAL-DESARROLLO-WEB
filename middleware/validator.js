// middleware/validator.js
const { body, param, query, validationResult } = require('express-validator');
const { AppError } = require('./errorHandler');

/**
 * Middleware para procesar resultados de validación
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const detalles = errors.array().map(err => {
      if (err.msg === 'Invalid value') {
        return `El campo '${err.param}' es inválido`;
      }
      return err.msg;
    });

    return res.status(400).json({
      codigo: 'VALIDATION_ERROR',
      mensaje: 'Los datos enviados no son válidos',
      detalles,
      timestamp: new Date().toISOString(),
      path: req.path
    });
  }
  
  next();
};

/**
 * Validaciones para Tickets
 */
const ticketValidators = {
  create: [
    body('titulo')
      .trim()
      .notEmpty().withMessage('El título es requerido')
      .isLength({ min: 5, max: 200 }).withMessage('El título debe tener entre 5 y 200 caracteres'),
    
    body('descripcion')
      .trim()
      .notEmpty().withMessage('La descripción es requerida')
      .isLength({ min: 10, max: 5000 }).withMessage('La descripción debe tener entre 10 y 5000 caracteres'),
    
    body('categoriaId')
      .notEmpty().withMessage('La categoría es requerida')
      .isString().withMessage('La categoría debe ser un string'),
    
    body('prioridad')
      .notEmpty().withMessage('La prioridad es requerida')
      .isIn(['baja', 'media', 'alta', 'urgente']).withMessage('Prioridad inválida'),
    
    validate
  ],

  update: [
    body('titulo')
      .optional()
      .trim()
      .isLength({ min: 5, max: 200 }).withMessage('El título debe tener entre 5 y 200 caracteres'),
    
    body('descripcion')
      .optional()
      .trim()
      .isLength({ min: 10, max: 5000 }).withMessage('La descripción debe tener entre 10 y 5000 caracteres'),
    
    body('estado')
      .optional()
      .isIn(['abierto', 'en_progreso', 'resuelto', 'cerrado']).withMessage('Estado inválido'),
    
    body('prioridad')
      .optional()
      .isIn(['baja', 'media', 'alta', 'urgente']).withMessage('Prioridad inválida'),
    
    body('asignadoA')
      .optional({ nullable: true })
      .isString().withMessage('El ID del asignado debe ser un string'),
    
    validate
  ],

  id: [
    param('ticketId')
      .notEmpty().withMessage('El ID del ticket es requerido')
      .matches(/^TKT-\d+$/).withMessage('Formato de ID de ticket inválido'),
    validate
  ]
};

/**
 * Validaciones para Usuarios
 */
const userValidators = {
  create: [
    body('nombre')
      .trim()
      .notEmpty().withMessage('El nombre es requerido')
      .isLength({ min: 3, max: 200 }).withMessage('El nombre debe tener entre 3 y 200 caracteres'),
    
    body('email')
      .trim()
      .notEmpty().withMessage('El email es requerido')
      .isEmail().withMessage('El email no es válido')
      .normalizeEmail(),
    
    body('password')
      .notEmpty().withMessage('La contraseña es requerida')
      .isLength({ min: 8 }).withMessage('La contraseña debe tener al menos 8 caracteres')
      .matches(/[A-Z]/).withMessage('La contraseña debe contener al menos una mayúscula')
      .matches(/[a-z]/).withMessage('La contraseña debe contener al menos una minúscula')
      .matches(/[0-9]/).withMessage('La contraseña debe contener al menos un número'),
    
    body('rol')
      .notEmpty().withMessage('El rol es requerido')
      .isIn(['cliente', 'agente', 'administrador']).withMessage('Rol inválido'),
    
    validate
  ],

  update: [
    body('nombre')
      .optional()
      .trim()
      .isLength({ min: 3, max: 200 }).withMessage('El nombre debe tener entre 3 y 200 caracteres'),
    
    body('email')
      .optional()
      .trim()
      .isEmail().withMessage('El email no es válido')
      .normalizeEmail(),
    
    body('rol')
      .optional()
      .isIn(['cliente', 'agente', 'administrador']).withMessage('Rol inválido'),
    
    body('activo')
      .optional()
      .isBoolean().withMessage('El campo activo debe ser booleano'),
    
    validate
  ],

  id: [
    param('usuarioId')
      .notEmpty().withMessage('El ID del usuario es requerido')
      .matches(/^USR-\d+$/).withMessage('Formato de ID de usuario inválido'),
    validate
  ]
};

/**
 * Validaciones para Autenticación
 */
const authValidators = {
  login: [
    body('email')
      .trim()
      .notEmpty().withMessage('El email es requerido')
      .isEmail().withMessage('El email no es válido')
      .normalizeEmail(),
    
    body('password')
      .notEmpty().withMessage('La contraseña es requerida'),
    
    validate
  ],

  changePassword: [
    body('passwordActual')
      .notEmpty().withMessage('La contraseña actual es requerida'),
    
    body('passwordNuevo')
      .notEmpty().withMessage('La contraseña nueva es requerida')
      .isLength({ min: 8 }).withMessage('La contraseña debe tener al menos 8 caracteres')
      .matches(/[A-Z]/).withMessage('La contraseña debe contener al menos una mayúscula')
      .matches(/[a-z]/).withMessage('La contraseña debe contener al menos una minúscula')
      .matches(/[0-9]/).withMessage('La contraseña debe contener al menos un número'),
    
    validate
  ]
};

/**
 * Validaciones para Comentarios
 */
const commentValidators = {
  create: [
    body('contenido')
      .trim()
      .notEmpty().withMessage('El contenido es requerido')
      .isLength({ min: 1, max: 5000 }).withMessage('El contenido debe tener entre 1 y 5000 caracteres'),
    
    body('esInterno')
      .optional()
      .isBoolean().withMessage('El campo esInterno debe ser booleano'),
    
    validate
  ],

  id: [
    param('comentarioId')
      .notEmpty().withMessage('El ID del comentario es requerido')
      .matches(/^COM-\d+$/).withMessage('Formato de ID de comentario inválido'),
    validate
  ]
};

/**
 * Validaciones para Categorías
 */
const categoryValidators = {
  create: [
    body('nombre')
      .trim()
      .notEmpty().withMessage('El nombre es requerido')
      .isLength({ min: 3, max: 100 }).withMessage('El nombre debe tener entre 3 y 100 caracteres'),
    
    body('descripcion')
      .optional()
      .trim()
      .isLength({ max: 500 }).withMessage('La descripción no puede exceder 500 caracteres'),
    
    body('color')
      .optional()
      .matches(/^#[0-9A-Fa-f]{6}$/).withMessage('El color debe ser un código hexadecimal válido'),
    
    validate
  ],

  update: [
    body('nombre')
      .optional()
      .trim()
      .isLength({ min: 3, max: 100 }).withMessage('El nombre debe tener entre 3 y 100 caracteres'),
    
    body('descripcion')
      .optional()
      .trim()
      .isLength({ max: 500 }).withMessage('La descripción no puede exceder 500 caracteres'),
    
    body('color')
      .optional()
      .matches(/^#[0-9A-Fa-f]{6}$/).withMessage('El color debe ser un código hexadecimal válido'),
    
    body('activa')
      .optional()
      .isBoolean().withMessage('El campo activa debe ser booleano'),
    
    validate
  ],

  id: [
    param('categoriaId')
      .notEmpty().withMessage('El ID de la categoría es requerido')
      .matches(/^CAT-\d+$/).withMessage('Formato de ID de categoría inválido'),
    validate
  ]
};

/**
 * Validaciones para queries de paginación
 */
const paginationValidators = [
  query('pagina')
    .optional()
    .isInt({ min: 1 }).withMessage('La página debe ser un número entero mayor a 0'),
  
  query('limite')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('El límite debe estar entre 1 y 100'),
  
  validate
];

module.exports = {
  validate,
  ticketValidators,
  userValidators,
  authValidators,
  commentValidators,
  categoryValidators,
  paginationValidators
};