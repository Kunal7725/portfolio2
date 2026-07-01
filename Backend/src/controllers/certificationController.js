const certificationService = require('../services/certificationService');
const createCrudController = require('./crudControllerFactory');

module.exports = createCrudController(certificationService, 'Certification');
