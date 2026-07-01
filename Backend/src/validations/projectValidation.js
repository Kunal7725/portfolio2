const Joi = require('joi');
const { PROJECT_STATUS } = require('../constants/enums');

const createProjectSchema = Joi.object({
  title: Joi.string().trim().min(2).max(120).required(),
  description: Joi.string().trim().min(10).required(),
  shortDescription: Joi.string().trim().max(200).optional().allow(''),
  techStack: Joi.array().items(Joi.string().trim()).default([]),
  githubUrl: Joi.string().uri().optional().allow(null, ''),
  liveUrl: Joi.string().uri().optional().allow(null, ''),
  thumbnail: Joi.string().optional().allow(null, ''),
  galleryImages: Joi.array().items(Joi.string()).default([]),
  featured: Joi.boolean().optional(),
  status: Joi.string().valid(...Object.values(PROJECT_STATUS)).optional(),
  displayOrder: Joi.number().optional(),
});

const updateProjectSchema = createProjectSchema.fork(
  ['title', 'description'],
  (field) => field.optional()
);

module.exports = { createProjectSchema, updateProjectSchema };
