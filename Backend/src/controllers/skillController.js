const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const skillService = require('../services/skillService');
const createCrudController = require('./crudControllerFactory');

const baseController = createCrudController(skillService, 'Skill');

const getGrouped = asyncHandler(async (req, res) => {
  const grouped = await skillService.getGroupedByCategory();
  return new ApiResponse(200, 'Skills fetched successfully', grouped).send(res);
});

module.exports = {
  ...baseController,
  getGrouped,
};
