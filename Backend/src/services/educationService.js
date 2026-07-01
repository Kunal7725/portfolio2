const Education = require('../models/Education');
const createCrudService = require('./crudServiceFactory');

module.exports = createCrudService(Education, 'Education');
