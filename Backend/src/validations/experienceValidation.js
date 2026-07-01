const Joi = require('joi');

const createExperienceSchema = Joi.object({
  companyName: Joi.string().trim().min(2).max(120).required(),
  role: Joi.string().trim().min(2).max(120).required(),
  location: Joi.string().trim().optional().allow(''),
  employmentType: Joi.string().optional(),
  startDate: Joi.date().required(),
  endDate: Joi.date().optional().allow(null),
  isCurrent: Joi.boolean().optional(),
  description: Joi.array().items(Joi.string()).default([]),
  companyLogo: Joi.string().optional().allow(null, ''),
  displayOrder: Joi.number().optional(),
});

const updateExperienceSchema = createExperienceSchema.fork(
  ['companyName', 'role', 'startDate'],
  (field) => field.optional()
);

module.exports = { createExperienceSchema, updateExperienceSchema };
