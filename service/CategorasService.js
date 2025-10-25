'use strict';


/**
 * Crear categoría
 * Crea una nueva categoría (solo administradores)
 *
 * body CrearCategoria 
 * returns Categoria
 **/
exports.createCategory = function(body) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "descripcion" : "Problemas técnicos y errores del sistema",
  "color" : "#FF5733",
  "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
  "id" : "CAT-001",
  "nombre" : "Soporte Técnico",
  "activa" : true
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Eliminar categoría
 * Desactiva una categoría
 *
 * categoriaId String 
 * no response value expected for this operation
 **/
exports.deleteCategory = function(categoriaId) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Listar categorías
 * Obtiene todas las categorías disponibles
 *
 * activa Boolean  (optional)
 * returns List
 **/
exports.getCategories = function(activa) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = [ {
  "descripcion" : "Problemas técnicos y errores del sistema",
  "color" : "#FF5733",
  "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
  "id" : "CAT-001",
  "nombre" : "Soporte Técnico",
  "activa" : true
}, {
  "descripcion" : "Problemas técnicos y errores del sistema",
  "color" : "#FF5733",
  "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
  "id" : "CAT-001",
  "nombre" : "Soporte Técnico",
  "activa" : true
} ];
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Obtener categoría
 *
 * categoriaId String 
 * returns Categoria
 **/
exports.getCategory = function(categoriaId) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "descripcion" : "Problemas técnicos y errores del sistema",
  "color" : "#FF5733",
  "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
  "id" : "CAT-001",
  "nombre" : "Soporte Técnico",
  "activa" : true
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Actualizar categoría
 *
 * body ActualizarCategoria 
 * categoriaId String 
 * returns Categoria
 **/
exports.updateCategory = function(body,categoriaId) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "descripcion" : "Problemas técnicos y errores del sistema",
  "color" : "#FF5733",
  "fechaCreacion" : "2000-01-23T04:56:07.000+00:00",
  "id" : "CAT-001",
  "nombre" : "Soporte Técnico",
  "activa" : true
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

