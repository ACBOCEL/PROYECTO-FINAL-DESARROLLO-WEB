// service/AuthService.js
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');
const authConfig = require('../config/auth');
const { AppError } = require('../middleware/errorHandler');

class AuthService {
  /**
   * Iniciar sesión
   */
  async login(email, password) {
    // Buscar usuario por email
    const usuario = await Usuario.findOne({ 
      where: { email, activo: true } 
    });

    if (!usuario) {
      throw new AppError('Credenciales inválidas', 401, 'INVALID_CREDENTIALS');
    }

    // Verificar contraseña
    const passwordValido = await usuario.verificarPassword(password);
    if (!passwordValido) {
      throw new AppError('Credenciales inválidas', 401, 'INVALID_CREDENTIALS');
    }

    // Generar tokens
    const token = this.generarToken(usuario);
    const refreshToken = this.generarRefreshToken(usuario);

    return {
      token,
      refreshToken,
      usuario: usuario.toJSON(),
      expiresIn: this.extraerTiempoExpiracion(authConfig.jwt.expiresIn)
    };
  }

  /**
   * Renovar token
   */
  async refreshToken(refreshToken) {
    try {
      const decoded = jwt.verify(refreshToken, authConfig.jwt.refreshSecret);

      const usuario = await Usuario.findByPk(decoded.id);
      if (!usuario || !usuario.activo) {
        throw new AppError('Usuario no encontrado o inactivo', 401, 'USER_NOT_FOUND');
      }

      const nuevoToken = this.generarToken(usuario);
      
      return {
        token: nuevoToken,
        expiresIn: this.extraerTiempoExpiracion(authConfig.jwt.expiresIn)
      };
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new AppError('El refresh token ha expirado', 401, 'REFRESH_TOKEN_EXPIRED');
      }
      throw new AppError('Refresh token inválido', 401, 'INVALID_REFRESH_TOKEN');
    }
  }

  /**
   * Cambiar contraseña
   */
  async cambiarPassword(usuarioId, passwordActual, passwordNuevo) {
    const usuario = await Usuario.findByPk(usuarioId);
    
    if (!usuario) {
      throw new AppError('Usuario no encontrado', 404, 'USER_NOT_FOUND');
    }

    // Verificar contraseña actual
    const passwordValido = await usuario.verificarPassword(passwordActual);
    if (!passwordValido) {
      throw new AppError('Contraseña actual incorrecta', 400, 'INVALID_CURRENT_PASSWORD');
    }

    // Hashear nueva contraseña
    const passwordHash = await Usuario.hashPassword(passwordNuevo);
    
    // Actualizar contraseña
    await usuario.update({ password_hash: passwordHash });

    return { mensaje: 'Contraseña actualizada exitosamente' };
  }

  /**
   * Generar token JWT
   */
  generarToken(usuario) {
    const payload = {
      id: usuario.id,
      email: usuario.email,
      rol: usuario.rol,
      nombre: usuario.nombre
    };

    return jwt.sign(payload, authConfig.jwt.secret, {
      expiresIn: authConfig.jwt.expiresIn,
      issuer: authConfig.jwt.issuer,
      audience: authConfig.jwt.audience
    });
  }

  /**
   * Generar refresh token
   */
  generarRefreshToken(usuario) {
    const payload = {
      id: usuario.id,
      tipo: 'refresh'
    };

    return jwt.sign(payload, authConfig.jwt.refreshSecret, {
      expiresIn: authConfig.jwt.refreshExpiresIn,
      issuer: authConfig.jwt.issuer,
      audience: authConfig.jwt.audience
    });
  }

  /**
   * Extraer tiempo de expiración en segundos
   */
  extraerTiempoExpiracion(tiempo) {
    const unidad = tiempo.slice(-1);
    const valor = parseInt(tiempo.slice(0, -1));

    switch (unidad) {
      case 's': return valor;
      case 'm': return valor * 60;
      case 'h': return valor * 3600;
      case 'd': return valor * 86400;
      default: return 3600;
    }
  }

  /**
   * Validar política de contraseñas
   */
  validarPassword(password) {
    const errores = [];
    const policy = authConfig.password;

    if (password.length < policy.minLength) {
      errores.push(`La contraseña debe tener al menos ${policy.minLength} caracteres`);
    }

    if (policy.requireUppercase && !/[A-Z]/.test(password)) {
      errores.push('La contraseña debe contener al menos una letra mayúscula');
    }

    if (policy.requireLowercase && !/[a-z]/.test(password)) {
      errores.push('La contraseña debe contener al menos una letra minúscula');
    }

    if (policy.requireNumbers && !/[0-9]/.test(password)) {
      errores.push('La contraseña debe contener al menos un número');
    }

    if (policy.requireSpecialChars && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errores.push('La contraseña debe contener al menos un carácter especial');
    }

    return errores;
  }
}

module.exports = new AuthService();