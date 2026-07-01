const Experience = require('../models/Experience');
const createCrudService = require('./crudServiceFactory');

module.exports = createCrudService(Experience, 'Experience');
