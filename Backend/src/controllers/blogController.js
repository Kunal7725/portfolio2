const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const blogService = require('../services/blogService');
const activityLogService = require('../services/activityLogService');
const createCrudController = require('./crudControllerFactory');

const baseController = createCrudController(blogService, 'Blog');

// override create/update since blogs need the author id attached
const create = asyncHandler(async (req, res) => {
  const blog = await blogService.create(req.body, req.admin._id);

  await activityLogService.logActivity({
    actor: req.admin._id,
    action: 'CREATED_BLOG',
    targetModel: 'Blog',
    targetId: blog._id,
    description: `Created blog post "${blog.title}"`,
  });

  return new ApiResponse(201, 'Blog created successfully', blog).send(res);
});

const update = asyncHandler(async (req, res) => {
  const blog = await blogService.updateById(req.params.id, req.body);

  await activityLogService.logActivity({
    actor: req.admin._id,
    action: 'UPDATED_BLOG',
    targetModel: 'Blog',
    targetId: blog._id,
    description: `Updated blog post "${blog.title}"`,
  });

  return new ApiResponse(200, 'Blog updated successfully', blog).send(res);
});

const getBySlug = asyncHandler(async (req, res) => {
  const blog = await blogService.getBySlug(req.params.slug);
  return new ApiResponse(200, 'Blog fetched successfully', blog).send(res);
});

const getPublished = asyncHandler(async (req, res) => {
  const blogs = await blogService.getPublished();
  return new ApiResponse(200, 'Published blogs fetched successfully', blogs).send(res);
});

module.exports = {
  ...baseController,
  create,
  update,
  getBySlug,
  getPublished,
};
