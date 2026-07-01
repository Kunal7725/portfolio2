const educationService = require('../services/educationService');
const createCrudController = require('./crudControllerFactory');

module.exports = createCrudController(educationService, 'Education');
