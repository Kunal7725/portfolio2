const Joi = require('joi');

const createContactMessageSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().trim().email().required(),
  phone: Joi.string().trim().max(20).optional().allow(''),
  subject: Joi.string().trim().max(150).optional().allow(''),
  message: Joi.string().trim().min(10).max(2000).required(),
});

module.exports = { createContactMessageSchema };
