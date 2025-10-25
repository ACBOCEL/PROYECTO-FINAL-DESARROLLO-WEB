'use strict';

var utils = require('../utils/writer.js');
var Notificaciones = require('../service/NotificacionesService');

module.exports.sendNotification = function sendNotification (req, res, next, body, ticketId) {
  Notificaciones.sendNotification(body, ticketId)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
