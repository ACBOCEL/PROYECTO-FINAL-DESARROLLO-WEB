'use strict';


/**
 * Reporte de agentes
 * Obtiene estadísticas de desempeño de agentes
 *
 * returns List
 **/
exports.getAgentReport = function() {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = [ {
  "ticketsEnProgreso" : 6,
  "ticketsAbiertos" : 0,
  "ticketsResueltos" : 1,
  "totalTickets" : 5,
  "id" : "id",
  "tiempoPromedioResolucion" : 2.3021358869347655,
  "nombre" : "nombre",
  "tasaResolucion" : 7.061401241503109,
  "ticketsCerrados" : 5
}, {
  "ticketsEnProgreso" : 6,
  "ticketsAbiertos" : 0,
  "ticketsResueltos" : 1,
  "totalTickets" : 5,
  "id" : "id",
  "tiempoPromedioResolucion" : 2.3021358869347655,
  "nombre" : "nombre",
  "tasaResolucion" : 7.061401241503109,
  "ticketsCerrados" : 5
} ];
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Reporte por categorías
 * Obtiene estadísticas agrupadas por categoría
 *
 * returns List
 **/
exports.getCategoryReport = function() {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = [ {
  "enProgreso" : 1,
  "abiertos" : 6,
  "categoria" : "categoria",
  "totalTickets" : 0,
  "resueltos" : 5,
  "tiempoPromedioResolucion" : 2.3021358869347655,
  "categoriaId" : "categoriaId",
  "cerrados" : 5
}, {
  "enProgreso" : 1,
  "abiertos" : 6,
  "categoria" : "categoria",
  "totalTickets" : 0,
  "resueltos" : 5,
  "tiempoPromedioResolucion" : 2.3021358869347655,
  "categoriaId" : "categoriaId",
  "cerrados" : 5
} ];
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Estadísticas generales
 * Obtiene estadísticas generales del sistema
 *
 * fechaDesde Date  (optional)
 * fechaHasta Date  (optional)
 * returns Estadisticas
 **/
exports.getStatistics = function(fechaDesde,fechaHasta) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "ticketsPorPrioridad" : {
    "alta" : 1,
    "baja" : 0,
    "urgente" : 5,
    "media" : 6
  },
  "totalTickets" : 1250,
  "ticketsPorEstado" : {
    "cerrado" : 195,
    "en_progreso" : 120,
    "abierto" : 45,
    "resuelto" : 890
  },
  "tiempoPromedioResolucion" : 24.5,
  "satisfaccionCliente" : 4.2,
  "tasaResolucionPrimerContacto" : 67.8
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

