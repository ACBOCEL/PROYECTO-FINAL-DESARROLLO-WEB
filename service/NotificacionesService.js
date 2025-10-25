'use strict';


/**
 * Enviar notificación
 * Envía una notificación por correo electrónico sobre el ticket
 *
 * body SolicitudNotificacion 
 * ticketId String ID único del ticket
 * returns inline_response_202
 **/
exports.sendNotification = function(body,ticketId) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "mensaje" : "Notificación encolada exitosamente",
  "notificacionId" : "NOT-12345"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

