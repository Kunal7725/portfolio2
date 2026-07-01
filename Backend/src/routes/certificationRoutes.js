const certificationController = require('../controllers/certificationController');
const createCrudRouter = require('./crudRouteFactory');
const {
  createCertificationSchema,
  updateCertificationSchema,
} = require('../validations/certificationValidation');

module.exports = createCrudRouter(certificationController, {
  createSchema: createCertificationSchema,
  updateSchema: updateCertificationSchema,
});
