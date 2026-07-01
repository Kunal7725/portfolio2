const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const serviceOfferingService = require('../services/serviceOfferingService');
const createCrudController = require('./crudControllerFactory');

const baseController = createCrudController(serviceOfferingService, 'Service');

const getActive = asyncHandler(async (req, res) => {
  const services = await serviceOfferingService.getActive();
  return new ApiResponse(200, 'Active services fetched successfully', services).send(res);
});

module.exports = {
  ...baseController,
  getActive,
};
