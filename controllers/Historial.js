'use strict';

var utils = require('../utils/writer.js');
var Historial = require('../service/HistorialService');

module.exports.getTicketHistory = function getTicketHistory (req, res, next, ticketId) {
  Historial.getTicketHistory(ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
