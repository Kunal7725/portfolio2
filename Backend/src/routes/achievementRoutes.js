const achievementController = require('../controllers/achievementController');
const createCrudRouter = require('./crudRouteFactory');
const { createAchievementSchema, updateAchievementSchema } = require('../validations/achievementValidation');

module.exports = createCrudRouter(achievementController, {
  createSchema: createAchievementSchema,
  updateSchema: updateAchievementSchema,
});
