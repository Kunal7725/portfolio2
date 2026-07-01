const ApiError = require('../utils/ApiError');

// Most of the content modules (skills, experience, education, etc.) need the
// exact same create/read/update/delete logic. Rather than copy-pasting this
// twelve times, we generate it once per model and let individual services
// override or extend whatever needs custom behaviour.
const createCrudService = (Model, entityName = 'Resource') => {
  const create = async (payload) => {
    const doc = await Model.create(payload);
    return doc;
  };

  const getAll = async (filter = {}, options = {}) => {
    const { sort = { displayOrder: 1, createdAt: -1 }, limit, skip } = options;

    let query = Model.find(filter).sort(sort);

    if (skip) query = query.skip(skip);
    if (limit) query = query.limit(limit);

    return query.exec();
  };

  const getById = async (id) => {
    const doc = await Model.findById(id);

    if (!doc) {
      throw new ApiError(404, `${entityName} not found`);
    }

    return doc;
  };

  const updateById = async (id, payload) => {
    const doc = await Model.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });

    if (!doc) {
      throw new ApiError(404, `${entityName} not found`);
    }

    return doc;
  };

  const deleteById = async (id) => {
    const doc = await Model.findByIdAndDelete(id);

    if (!doc) {
      throw new ApiError(404, `${entityName} not found`);
    }

    return doc;
  };

  const count = async (filter = {}) => {
    return Model.countDocuments(filter);
  };

  return { create, getAll, getById, updateById, deleteById, count };
};

module.exports = createCrudService;
