const Joi = require('joi');

const createServiceSchema = Joi.object({
  title: Joi.string().trim().min(2).max(120).required(),
  description: Joi.string().trim().min(5).required(),
  icon: Joi.string().optional().allow(null, ''),
  startingPrice: Joi.number().min(0).optional().allow(null),
  isActive: Joi.boolean().optional(),
  displayOrder: Joi.number().optional(),
});

const updateServiceSchema = createServiceSchema.fork(
  ['title', 'description'],
  (field) => field.optional()
);

module.exports = { createServiceSchema, updateServiceSchema };
