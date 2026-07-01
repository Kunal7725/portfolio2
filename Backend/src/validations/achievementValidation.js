const Joi = require('joi');

const createAchievementSchema = Joi.object({
  title: Joi.string().trim().min(2).max(150).required(),
  description: Joi.string().optional().allow(''),
  date: Joi.date().optional(),
  icon: Joi.string().optional().allow(null, ''),
  displayOrder: Joi.number().optional(),
});

const updateAchievementSchema = createAchievementSchema.fork(
  ['title'],
  (field) => field.optional()
);

module.exports = { createAchievementSchema, updateAchievementSchema };
