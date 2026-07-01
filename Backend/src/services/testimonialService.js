const Testimonial = require('../models/Testimonial');
const createCrudService = require('./crudServiceFactory');

const baseService = createCrudService(Testimonial, 'Testimonial');

const getApproved = async () => {
  return Testimonial.find({ isApproved: true }).sort({ displayOrder: 1, createdAt: -1 });
};

module.exports = {
  ...baseService,
  getApproved,
};
