'use strict';


/**
 * Crear usuario
 * Crea un nuevo usuario (solo administradores)
 *
 * body CrearUsuario 
 * returns Usuario
 **/
exports.createUser = function(body) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
  "id" : "USR-123",
  "nombre" : "Juan Pérez",
  "email" : "juan.perez@ejemplo.com",
  "rol" : "agente",
  "activo" : true
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Eliminar usuario
 * Desactiva un usuario (soft delete)
 *
 * usuarioId String 
 * no response value expected for this operation
 **/
exports.deleteUser = function(usuarioId) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Obtener perfil actual
 * Obtiene el perfil del usuario autenticado
 *
 * returns Usuario
 **/
exports.getCurrentUser = function() {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
  "id" : "USR-123",
  "nombre" : "Juan Pérez",
  "email" : "juan.perez@ejemplo.com",
  "rol" : "agente",
  "activo" : true
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Obtener usuario
 * Obtiene los detalles de un usuario
 *
 * usuarioId String 
 * returns Usuario
 **/
exports.getUser = function(usuarioId) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
  "id" : "USR-123",
  "nombre" : "Juan Pérez",
  "email" : "juan.perez@ejemplo.com",
  "rol" : "agente",
  "activo" : true
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Listar usuarios
 * Obtiene la lista de usuarios (filtrable por rol)
 *
 * rol String  (optional)
 * activo Boolean  (optional)
 * busqueda String Búsqueda por nombre o email (optional)
 * pagina Integer  (optional)
 * limite Integer  (optional)
 * returns inline_response_200_3
 **/
exports.getUsers = function(rol,activo,busqueda,pagina,limite) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "paginacion" : {
    "pagina" : 1,
    "total" : 150,
    "totalPaginas" : 8,
    "limite" : 20
  },
  "usuarios" : [ {
    "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
    "id" : "USR-123",
    "nombre" : "Juan Pérez",
    "email" : "juan.perez@ejemplo.com",
    "rol" : "agente",
    "activo" : true
  }, {
    "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
    "id" : "USR-123",
    "nombre" : "Juan Pérez",
    "email" : "juan.perez@ejemplo.com",
    "rol" : "agente",
    "activo" : true
  } ]
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Actualizar usuario
 * Actualiza la información de un usuario
 *
 * body ActualizarUsuario 
 * usuarioId String 
 * returns Usuario
 **/
exports.updateUser = function(body,usuarioId) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
  "id" : "USR-123",
  "nombre" : "Juan Pérez",
  "email" : "juan.perez@ejemplo.com",
  "rol" : "agente",
  "activo" : true
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

