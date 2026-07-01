const Joi = require('joi');

const updateProfileSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(100).optional(),
  title: Joi.string().trim().optional().allow(''),
  email: Joi.string().trim().email().optional(),
  phone: Joi.string().trim().optional().allow(''),
  location: Joi.string().trim().optional().allow(''),
  bio: Joi.string().optional().allow(''),
  resumeUrl: Joi.string().optional().allow(null, ''),
  profileImage: Joi.string().optional().allow(null, ''),
  socialLinks: Joi.object({
    github: Joi.string().uri().optional().allow(null, ''),
    linkedin: Joi.string().uri().optional().allow(null, ''),
    twitter: Joi.string().uri().optional().allow(null, ''),
    portfolio: Joi.string().uri().optional().allow(null, ''),
  }).optional(),
  availableForWork: Joi.boolean().optional(),
});

const updateAboutMeSchema = Joi.object({
  heading: Joi.string().trim().optional(),
  description: Joi.string().min(5).optional(),
  yearsOfExperience: Joi.number().min(0).optional(),
  highlights: Joi.array().items(Joi.string()).optional(),
  image: Joi.string().optional().allow(null, ''),
});

module.exports = { updateProfileSchema, updateAboutMeSchema };
