const educationController = require('../controllers/educationController');
const createCrudRouter = require('./crudRouteFactory');
const { createEducationSchema, updateEducationSchema } = require('../validations/educationValidation');

module.exports = createCrudRouter(educationController, {
  createSchema: createEducationSchema,
  updateSchema: updateEducationSchema,
});
