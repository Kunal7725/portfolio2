const Blog = require('../models/Blog');
const ApiError = require('../utils/ApiError');
const createCrudService = require('./crudServiceFactory');
const { BLOG_STATUS } = require('../constants/enums');

const baseService = createCrudService(Blog, 'Blog');

const create = async (payload, authorId) => {
  const data = { ...payload, author: authorId };

  if (data.status === BLOG_STATUS.PUBLISHED) {
    data.publishedAt = new Date();
  }

  return Blog.create(data);
};

const updateById = async (id, payload) => {
  const existing = await Blog.findById(id);

  if (!existing) {
    throw new ApiError(404, 'Blog not found');
  }

  // stamp publishedAt the first time a draft flips to published
  if (payload.status === BLOG_STATUS.PUBLISHED && existing.status !== BLOG_STATUS.PUBLISHED) {
    payload.publishedAt = new Date();
  }

  Object.assign(existing, payload);
  await existing.save();

  return existing;
};

const getBySlug = async (slug) => {
  const blog = await Blog.findOne({ slug, status: BLOG_STATUS.PUBLISHED });

  if (!blog) {
    throw new ApiError(404, 'Blog not found');
  }

  blog.views += 1;
  await blog.save();

  return blog;
};

const getPublished = async () => {
  return Blog.find({ status: BLOG_STATUS.PUBLISHED }).sort({ publishedAt: -1 });
};

module.exports = {
  ...baseService,
  create,
  updateById,
  getBySlug,
  getPublished,
};
