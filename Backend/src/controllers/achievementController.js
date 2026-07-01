const achievementService = require('../services/achievementService');
const createCrudController = require('./crudControllerFactory');

module.exports = createCrudController(achievementService, 'Achievement');
