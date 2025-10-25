// middleware/auth.middleware.js
const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth');

/**
 * Middleware para verificar el token JWT
 */
const verifyToken = (req, res, next) => {
  try {
    // Obtener el token del header Authorization
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        codigo: 'TOKEN_MISSING',
        mensaje: 'Token de autenticación no proporcionado',
        timestamp: new Date().toISOString(),
        path: req.path
      });
    }

    // Verificar formato: "Bearer <token>"
    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({
        codigo: 'TOKEN_INVALID_FORMAT',
        mensaje: 'Formato de token inválido. Use: Bearer <token>',
        timestamp: new Date().toISOString(),
        path: req.path
      });
    }

    const token = parts[1];

    // Verificar y decodificar el token
    const decoded = jwt.verify(token, authConfig.jwt.secret, {
      issuer: authConfig.jwt.issuer,
      audience: authConfig.jwt.audience
    });

    // Agregar información del usuario al request
    req.user = {
      id: decoded.id,
      email: decoded.email,
      rol: decoded.rol,
      nombre: decoded.nombre
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        codigo: 'TOKEN_EXPIRED',
        mensaje: 'El token ha expirado. Por favor, renueve su sesión',
        timestamp: new Date().toISOString(),
        path: req.path
      });
    }

    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        codigo: 'TOKEN_INVALID',
        mensaje: 'Token inválido',
        timestamp: new Date().toISOString(),
        path: req.path
      });
    }

    return res.status(500).json({
      codigo: 'AUTH_ERROR',
      mensaje: 'Error en la autenticación',
      timestamp: new Date().toISOString(),
      path: req.path
    });
  }
};

/**
 * Middleware para verificar roles
 * @param {Array<string>} rolesPermitidos - Array de roles permitidos
 */
const verifyRole = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        codigo: 'UNAUTHORIZED',
        mensaje: 'Usuario no autenticado',
        timestamp: new Date().toISOString(),
        path: req.path
      });
    }

    if (!rolesPermitidos.includes(req.user.rol)) {
      return res.status(403).json({
        codigo: 'FORBIDDEN',
        mensaje: 'No tienes permisos para realizar esta acción',
        detalles: [`Se requiere uno de los siguientes roles: ${rolesPermitidos.join(', ')}`],
        timestamp: new Date().toISOString(),
        path: req.path
      });
    }

    next();
  };
};

/**
 * Middleware opcional - permite acceso sin token pero lo valida si existe
 */
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next();
  }

  try {
    const parts = authHeader.split(' ');
    if (parts.length === 2 && parts[0] === 'Bearer') {
      const token = parts[1];
      const decoded = jwt.verify(token, authConfig.jwt.secret);
      req.user = {
        id: decoded.id,
        email: decoded.email,
        rol: decoded.rol,
        nombre: decoded.nombre
      };
    }
  } catch (error) {
    // Si el token es inválido, simplemente continuar sin usuario
    console.log('Token opcional inválido:', error.message);
  }

  next();
};

/**
 * Verificar que el usuario puede acceder a un recurso específico
 * Por ejemplo, un cliente solo puede ver sus propios tickets
 */
const verifyResourceAccess = (resourceIdParam = 'id') => {
  return async (req, res, next) => {
    try {
      const resourceId = req.params[resourceIdParam];
      const userId = req.user.id;
      const userRole = req.user.rol;

      // Los administradores y agentes tienen acceso a todo
      if (userRole === 'administrador' || userRole === 'agente') {
        return next();
      }

      // Aquí deberías implementar la lógica específica según el recurso
      // Este es un ejemplo básico
      // TODO: Implementar verificación de permisos específica

      next();
    } catch (error) {
      return res.status(500).json({
        codigo: 'PERMISSION_CHECK_ERROR',
        mensaje: 'Error al verificar permisos',
        timestamp: new Date().toISOString(),
        path: req.path
      });
    }
  };
};

module.exports = {
  verifyToken,
  verifyRole,
  optionalAuth,
  verifyResourceAccess
};