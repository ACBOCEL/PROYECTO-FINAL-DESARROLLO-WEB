// config/auth.js
require('dotenv').config();

module.exports = {
  // JWT Configuration
  jwt: {
    secret: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key',
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
    issuer: 'gestion-tickets-api',
    audience: 'gestion-tickets-app'
  },

  // Bcrypt Configuration
  bcrypt: {
    saltRounds: 10
  },

  // Password Policy
  password: {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: false
  },

  // Session Configuration
  session: {
    maxActiveSessions: 5 // Máximo de sesiones activas por usuario
  }
};