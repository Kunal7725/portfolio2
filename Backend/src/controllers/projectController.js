const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const projectService = require('../services/projectService');
const createCrudController = require('./crudControllerFactory');

const baseController = createCrudController(projectService, 'Project');

const getBySlug = asyncHandler(async (req, res) => {
  const project = await projectService.getBySlug(req.params.slug);
  return new ApiResponse(200, 'Project fetched successfully', project).send(res);
});

const getFeatured = asyncHandler(async (req, res) => {
  const projects = await projectService.getFeatured();
  return new ApiResponse(200, 'Featured projects fetched successfully', projects).send(res);
});

module.exports = {
  ...baseController,
  getBySlug,
  getFeatured,
};
