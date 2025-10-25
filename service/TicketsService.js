'use strict';


/**
 * Asignar ticket
 * Asigna un ticket a un agente (usa procedimiento almacenado)
 *
 * body TicketId_asignar_body 
 * ticketId String ID único del ticket
 * returns TicketCompleto
 **/
exports.assignTicket = function(body,ticketId) {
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
 * Cerrar ticket
 * Cierra un ticket (usa procedimiento almacenado)
 *
 * body TicketId_cerrar_body  (optional)
 * ticketId String ID único del ticket
 * returns TicketCompleto
 **/
exports.closeTicket = function(body,ticketId) {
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
 * Crear ticket
 * Crea un nuevo ticket de soporte
 *
 * body CrearTicket 
 * returns TicketCompleto
 **/
exports.createTicket = function(body) {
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
 * Crear ticket
 * Crea un nuevo ticket de soporte
 *
 * body CrearTicket 
 * returns TicketCompleto
 **/
exports.createTicket = function(body) {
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
 * Eliminar ticket
 * Elimina un ticket (solo administradores)
 *
 * ticketId String ID único del ticket
 * no response value expected for this operation
 **/
exports.deleteTicket = function(ticketId) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Obtener ticket
 * Obtiene los detalles completos de un ticket específico
 *
 * ticketId String ID único del ticket
 * returns TicketCompleto
 **/
exports.getTicket = function(ticketId) {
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
 * Listar tickets
 * Obtiene una lista paginada de tickets con filtros avanzados
 *
 * estado String Filtrar por estado (optional)
 * prioridad String Filtrar por prioridad (optional)
 * categoriaId String Filtrar por categoría (optional)
 * solicitanteId String Filtrar por solicitante (optional)
 * asignadoA String Filtrar por agente asignado (optional)
 * sinAsignar Boolean Mostrar solo tickets sin asignar (optional)
 * fechaDesde Date Filtrar desde fecha (ISO 8601) (optional)
 * fechaHasta Date Filtrar hasta fecha (ISO 8601) (optional)
 * busqueda String Búsqueda por título o descripción (optional)
 * pagina Integer Número de página (optional)
 * limite Integer Resultados por página (optional)
 * ordenarPor String Campo para ordenar (optional)
 * direccion String Dirección del ordenamiento (optional)
 * returns inline_response_200_2
 **/
exports.getTickets = function(estado,prioridad,categoriaId,solicitanteId,asignadoA,sinAsignar,fechaDesde,fechaHasta,busqueda,pagina,limite,ordenarPor,direccion) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "tickets" : [ "", "" ],
  "paginacion" : {
    "pagina" : 1,
    "total" : 150,
    "totalPaginas" : 8,
    "limite" : 20
  }
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Reabrir ticket
 * Reabre un ticket cerrado o resuelto
 *
 * body TicketId_reabrir_body 
 * ticketId String ID único del ticket
 * returns TicketCompleto
 **/
exports.reopenTicket = function(body,ticketId) {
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
 * Actualizar ticket
 * Actualiza un ticket existente. Los cambios se registran en el historial.
 *
 * body ActualizarTicket 
 * ticketId String ID único del ticket
 * returns TicketCompleto
 **/
exports.updateTicket = function(body,ticketId) {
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

