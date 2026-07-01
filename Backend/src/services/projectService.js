const Project = require('../models/Project');
const ApiError = require('../utils/ApiError');
const createCrudService = require('./crudServiceFactory');

const baseService = createCrudService(Project, 'Project');

const getBySlug = async (slug) => {
  const project = await Project.findOne({ slug });

  if (!project) {
    throw new ApiError(404, 'Project not found');
  }

  return project;
};

const getFeatured = async () => {
  return Project.find({ featured: true }).sort({ displayOrder: 1, createdAt: -1 });
};

module.exports = {
  ...baseService,
  getBySlug,
  getFeatured,
};
