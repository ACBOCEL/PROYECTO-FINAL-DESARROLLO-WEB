'use strict';


/**
 * Cambiar contraseña
 * Permite a un usuario cambiar su contraseña
 *
 * body Auth_cambiarpassword_body 
 * no response value expected for this operation
 **/
exports.changePassword = function(body) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Iniciar sesión
 * Autentica un usuario y devuelve un token JWT
 *
 * body Auth_login_body 
 * returns inline_response_200
 **/
exports.login = function(body) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "expiresIn" : 3600,
  "usuario" : {
    "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
    "id" : "USR-123",
    "nombre" : "Juan Pérez",
    "email" : "juan.perez@ejemplo.com",
    "rol" : "agente",
    "activo" : true
  },
  "token" : "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken" : "refreshToken"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Cerrar sesión
 * Invalida el token actual del usuario
 *
 * no response value expected for this operation
 **/
exports.logout = function() {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Renovar token
 * Renueva un token JWT usando el refresh token
 *
 * body Auth_refresh_body 
 * returns inline_response_200_1
 **/
exports.refreshToken = function(body) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "expiresIn" : 0,
  "token" : "token"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

