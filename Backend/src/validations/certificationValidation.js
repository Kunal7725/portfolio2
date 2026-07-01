const Joi = require('joi');

const createCertificationSchema = Joi.object({
  title: Joi.string().trim().min(2).max(150).required(),
  issuedBy: Joi.string().trim().min(2).max(150).required(),
  issueDate: Joi.date().optional(),
  expiryDate: Joi.date().optional().allow(null),
  credentialUrl: Joi.string().uri().optional().allow(null, ''),
  certificateImage: Joi.string().optional().allow(null, ''),
  displayOrder: Joi.number().optional(),
});

const updateCertificationSchema = createCertificationSchema.fork(
  ['title', 'issuedBy'],
  (field) => field.optional()
);

module.exports = { createCertificationSchema, updateCertificationSchema };
