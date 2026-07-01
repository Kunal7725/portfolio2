const Service = require('../models/Service');
const createCrudService = require('./crudServiceFactory');

const baseService = createCrudService(Service, 'Service');

const getActive = async () => {
  return Service.find({ isActive: true }).sort({ displayOrder: 1 });
};

module.exports = {
  ...baseService,
  getActive,
};
