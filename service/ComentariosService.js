'use strict';


/**
 * Agregar comentario
 * Agrega un comentario a un ticket
 *
 * body CrearComentario 
 * ticketId String ID único del ticket
 * returns ComentarioCompleto
 **/
exports.addComment = function(body,ticketId) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = "";
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Agregar comentario
 * Agrega un comentario a un ticket
 *
 * body CrearComentario 
 * ticketId String ID único del ticket
 * returns ComentarioCompleto
 **/
exports.addComment = function(body,ticketId) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = "";
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Eliminar comentario
 * Elimina un comentario (solo el autor o administrador)
 *
 * ticketId String ID único del ticket
 * comentarioId String 
 * no response value expected for this operation
 **/
exports.deleteComment = function(ticketId,comentarioId) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Listar comentarios
 * Obtiene todos los comentarios de un ticket. Los clientes solo ven comentarios públicos.
 *
 * ticketId String ID único del ticket
 * incluirInternos Boolean Incluir comentarios internos (solo agentes/admins) (optional)
 * returns List
 **/
exports.getComments = function(ticketId,incluirInternos) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = [ "", "" ];
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Editar comentario
 * Edita un comentario existente (solo el autor)
 *
 * body Comentarios_comentarioId_body 
 * ticketId String ID único del ticket
 * comentarioId String 
 * returns ComentarioCompleto
 **/
exports.updateComment = function(body,ticketId,comentarioId) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = "";
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

