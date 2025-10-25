'use strict';

var utils = require('../utils/writer.js');
var Comentarios = require('../service/ComentariosService');

module.exports.addComment = function addComment (req, res, next, body, ticketId) {
  Comentarios.addComment(body, ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.addComment = function addComment (req, res, next, body, ticketId) {
  Comentarios.addComment(body, ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.deleteComment = function deleteComment (req, res, next, ticketId, comentarioId) {
  Comentarios.deleteComment(ticketId, comentarioId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.getComments = function getComments (req, res, next, ticketId, incluirInternos) {
  Comentarios.getComments(ticketId, incluirInternos)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.updateComment = function updateComment (req, res, next, body, ticketId, comentarioId) {
  Comentarios.updateComment(body, ticketId, comentarioId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
