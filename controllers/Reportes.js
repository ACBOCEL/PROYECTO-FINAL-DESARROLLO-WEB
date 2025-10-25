'use strict';

var utils = require('../utils/writer.js');
var Reportes = require('../service/ReportesService');

module.exports.getAgentReport = function getAgentReport (req, res, next) {
  Reportes.getAgentReport()
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.getCategoryReport = function getCategoryReport (req, res, next) {
  Reportes.getCategoryReport()
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.getStatistics = function getStatistics (req, res, next, fechaDesde, fechaHasta) {
  Reportes.getStatistics(fechaDesde, fechaHasta)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
