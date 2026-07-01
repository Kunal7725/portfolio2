const Joi = require('joi');

const createEducationSchema = Joi.object({
  institution: Joi.string().trim().min(2).max(150).required(),
  degree: Joi.string().trim().min(2).max(120).required(),
  fieldOfStudy: Joi.string().trim().optional().allow(''),
  location: Joi.string().trim().optional().allow(''),
  startYear: Joi.number().integer().min(1950).max(2100).optional(),
  endYear: Joi.number().integer().min(1950).max(2100).optional(),
  grade: Joi.string().optional().allow(''),
  description: Joi.string().optional().allow(''),
  displayOrder: Joi.number().optional(),
});

const updateEducationSchema = createEducationSchema.fork(
  ['institution', 'degree'],
  (field) => field.optional()
);

module.exports = { createEducationSchema, updateEducationSchema };
