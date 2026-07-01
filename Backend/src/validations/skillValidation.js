const Joi = require('joi');
const { SKILL_CATEGORY } = require('../constants/enums');

const createSkillSchema = Joi.object({
  name: Joi.string().trim().min(1).max(60).required(),
  category: Joi.string().valid(...Object.values(SKILL_CATEGORY)).required(),
  proficiency: Joi.number().min(0).max(100).optional(),
  icon: Joi.string().optional().allow(null, ''),
  displayOrder: Joi.number().optional(),
});

const updateSkillSchema = createSkillSchema.fork(
  ['name', 'category'],
  (field) => field.optional()
);

module.exports = { createSkillSchema, updateSkillSchema };
