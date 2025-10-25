'use strict';

var utils = require('../utils/writer.js');
var Archivos = require('../service/ArchivosService');

module.exports.deleteAttachment = function deleteAttachment (req, res, next, archivoId) {
  Archivos.deleteAttachment(archivoId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.downloadAttachment = function downloadAttachment (req, res, next, archivoId) {
  Archivos.downloadAttachment(archivoId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.getAttachments = function getAttachments (req, res, next, ticketId) {
  Archivos.getAttachments(ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.uploadAttachment = function uploadAttachment (req, res, next, ticketId) {
  Archivos.uploadAttachment(ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
