const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const testimonialService = require('../services/testimonialService');
const createCrudController = require('./crudControllerFactory');

const baseController = createCrudController(testimonialService, 'Testimonial');

const getApproved = asyncHandler(async (req, res) => {
  const testimonials = await testimonialService.getApproved();
  return new ApiResponse(200, 'Approved testimonials fetched successfully', testimonials).send(res);
});

module.exports = {
  ...baseController,
  getApproved,
};
