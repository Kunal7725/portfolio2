const experienceController = require('../controllers/experienceController');
const createCrudRouter = require('./crudRouteFactory');
const { createExperienceSchema, updateExperienceSchema } = require('../validations/experienceValidation');

module.exports = createCrudRouter(experienceController, {
  createSchema: createExperienceSchema,
  updateSchema: updateExperienceSchema,
});
