const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const activityLogService = require('../services/activityLogService');

// pairs with crudServiceFactory — generates standard create/list/get/update/delete
// handlers and logs an activity entry on writes so the dashboard feed has something to show
const createCrudController = (service, entityName = 'Resource') => {
  const create = asyncHandler(async (req, res) => {
    const doc = await service.create(req.body);

    await activityLogService.logActivity({
      actor: req.admin?._id,
      action: `CREATED_${entityName.toUpperCase()}`,
      targetModel: entityName,
      targetId: doc._id,
      description: `Created a new ${entityName.toLowerCase()}`,
    });

    return new ApiResponse(201, `${entityName} created successfully`, doc).send(res);
  });

  const getAll = asyncHandler(async (req, res) => {
    const docs = await service.getAll();
    return new ApiResponse(200, `${entityName} list fetched successfully`, docs).send(res);
  });

  const getOne = asyncHandler(async (req, res) => {
    const doc = await service.getById(req.params.id);
    return new ApiResponse(200, `${entityName} fetched successfully`, doc).send(res);
  });

  const update = asyncHandler(async (req, res) => {
    const doc = await service.updateById(req.params.id, req.body);

    await activityLogService.logActivity({
      actor: req.admin?._id,
      action: `UPDATED_${entityName.toUpperCase()}`,
      targetModel: entityName,
      targetId: doc._id,
      description: `Updated a ${entityName.toLowerCase()}`,
    });

    return new ApiResponse(200, `${entityName} updated successfully`, doc).send(res);
  });

  const remove = asyncHandler(async (req, res) => {
    const doc = await service.deleteById(req.params.id);

    await activityLogService.logActivity({
      actor: req.admin?._id,
      action: `DELETED_${entityName.toUpperCase()}`,
      targetModel: entityName,
      targetId: doc._id,
      description: `Deleted a ${entityName.toLowerCase()}`,
    });

    return new ApiResponse(200, `${entityName} deleted successfully`).send(res);
  });

  return { create, getAll, getOne, update, remove };
};

module.exports = createCrudController;
