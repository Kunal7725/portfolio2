const Joi = require('joi');

const createTestimonialSchema = Joi.object({
  clientName: Joi.string().trim().min(2).max(120).required(),
  clientRole: Joi.string().trim().optional().allow(''),
  clientImage: Joi.string().optional().allow(null, ''),
  message: Joi.string().trim().min(5).required(),
  rating: Joi.number().min(1).max(5).optional(),
  isApproved: Joi.boolean().optional(),
  displayOrder: Joi.number().optional(),
});

const updateTestimonialSchema = createTestimonialSchema.fork(
  ['clientName', 'message'],
  (field) => field.optional()
);

module.exports = { createTestimonialSchema, updateTestimonialSchema };
