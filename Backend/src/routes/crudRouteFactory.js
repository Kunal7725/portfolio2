const express = require('express');
const authenticate = require('../middlewares/authenticate');
const validate = require('../middlewares/validate');

// builds the standard public-GET / admin-protected-write route set shared by
// most of the simple content modules (skills, experience, education, etc.)
const createCrudRouter = (controller, { createSchema, updateSchema }) => {
  const router = express.Router();

  router.get('/', controller.getAll);
  router.get('/:id', controller.getOne);

  router.post('/', authenticate, validate(createSchema), controller.create);
  router.put('/:id', authenticate, validate(updateSchema), controller.update);
  router.delete('/:id', authenticate, controller.remove);

  return router;
};

module.exports = createCrudRouter;
