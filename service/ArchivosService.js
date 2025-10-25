'use strict';


/**
 * Eliminar archivo
 * Elimina un archivo adjunto
 *
 * archivoId String 
 * no response value expected for this operation
 **/
exports.deleteAttachment = function(archivoId) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Descargar archivo
 * Descarga un archivo adjunto
 *
 * archivoId String 
 * returns byte[]
 **/
exports.downloadAttachment = function(archivoId) {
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
 * Listar archivos adjuntos
 * Obtiene la lista de archivos adjuntos de un ticket
 *
 * ticketId String ID único del ticket
 * returns List
 **/
exports.getAttachments = function(ticketId) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = [ {
  "nombreArchivo" : "captura-error.png",
  "fechaSubida" : "2000-01-23T04:56:07.000+00:00",
  "tamanoBytes" : 524288,
  "urlAlmacenamiento" : "https://storage.ejemplo.com/archivos/abc123.png",
  "id" : "FILE-001",
  "ticketId" : "TKT-001234",
  "tipoMime" : "image/png",
  "comentarioId" : "COM-001"
}, {
  "nombreArchivo" : "captura-error.png",
  "fechaSubida" : "2000-01-23T04:56:07.000+00:00",
  "tamanoBytes" : 524288,
  "urlAlmacenamiento" : "https://storage.ejemplo.com/archivos/abc123.png",
  "id" : "FILE-001",
  "ticketId" : "TKT-001234",
  "tipoMime" : "image/png",
  "comentarioId" : "COM-001"
} ];
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Subir archivo
 * Sube uno o más archivos adjuntos al ticket
 *
 * ticketId String ID único del ticket
 * returns List
 **/
exports.uploadAttachment = function(ticketId) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = [ {
  "nombreArchivo" : "captura-error.png",
  "fechaSubida" : "2000-01-23T04:56:07.000+00:00",
  "tamanoBytes" : 524288,
  "urlAlmacenamiento" : "https://storage.ejemplo.com/archivos/abc123.png",
  "id" : "FILE-001",
  "ticketId" : "TKT-001234",
  "tipoMime" : "image/png",
  "comentarioId" : "COM-001"
}, {
  "nombreArchivo" : "captura-error.png",
  "fechaSubida" : "2000-01-23T04:56:07.000+00:00",
  "tamanoBytes" : 524288,
  "urlAlmacenamiento" : "https://storage.ejemplo.com/archivos/abc123.png",
  "id" : "FILE-001",
  "ticketId" : "TKT-001234",
  "tipoMime" : "image/png",
  "comentarioId" : "COM-001"
} ];
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

