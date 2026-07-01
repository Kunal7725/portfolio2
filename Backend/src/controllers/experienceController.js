const experienceService = require('../services/experienceService');
const createCrudController = require('./crudControllerFactory');

module.exports = createCrudController(experienceService, 'Experience');
