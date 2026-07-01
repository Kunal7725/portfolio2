const Joi = require('joi');
const { BLOG_STATUS } = require('../constants/enums');

const createBlogSchema = Joi.object({
  title: Joi.string().trim().min(2).max(200).required(),
  content: Joi.string().min(20).required(),
  excerpt: Joi.string().max(250).optional().allow(''),
  coverImage: Joi.string().optional().allow(null, ''),
  tags: Joi.array().items(Joi.string().trim()).default([]),
  status: Joi.string().valid(...Object.values(BLOG_STATUS)).optional(),
});

const updateBlogSchema = createBlogSchema.fork(
  ['title', 'content'],
  (field) => field.optional()
);

module.exports = { createBlogSchema, updateBlogSchema };
