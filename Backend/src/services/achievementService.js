const Achievement = require('../models/Achievement');
const createCrudService = require('./crudServiceFactory');

module.exports = createCrudService(Achievement, 'Achievement');
