const Certification = require('../models/Certification');
const createCrudService = require('./crudServiceFactory');

module.exports = createCrudService(Certification, 'Certification');
