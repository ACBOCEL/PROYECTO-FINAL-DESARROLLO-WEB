'use strict';

var utils = require('../utils/writer.js');
var Tickets = require('../service/TicketsService');

module.exports.assignTicket = function assignTicket (req, res, next, body, ticketId) {
  Tickets.assignTicket(body, ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.closeTicket = function closeTicket (req, res, next, body, ticketId) {
  Tickets.closeTicket(body, ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.createTicket = function createTicket (req, res, next, body) {
  Tickets.createTicket(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.createTicket = function createTicket (req, res, next, body) {
  Tickets.createTicket(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.deleteTicket = function deleteTicket (req, res, next, ticketId) {
  Tickets.deleteTicket(ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.getTicket = function getTicket (req, res, next, ticketId) {
  Tickets.getTicket(ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.getTickets = function getTickets (req, res, next, estado, prioridad, categoriaId, solicitanteId, asignadoA, sinAsignar, fechaDesde, fechaHasta, busqueda, pagina, limite, ordenarPor, direccion) {
  Tickets.getTickets(estado, prioridad, categoriaId, solicitanteId, asignadoA, sinAsignar, fechaDesde, fechaHasta, busqueda, pagina, limite, ordenarPor, direccion)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.reopenTicket = function reopenTicket (req, res, next, body, ticketId) {
  Tickets.reopenTicket(body, ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.updateTicket = function updateTicket (req, res, next, body, ticketId) {
  Tickets.updateTicket(body, ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
