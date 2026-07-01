const express = require('express');
const serviceController = require('../controllers/serviceController');
const authenticate = require('../middlewares/authenticate');
const validate = require('../middlewares/validate');
const { createServiceSchema, updateServiceSchema } = require('../validations/serviceValidation');

const router = express.Router();

router.get('/', serviceController.getAll);
router.get('/active', serviceController.getActive);
router.get('/:id', serviceController.getOne);

router.post('/', authenticate, validate(createServiceSchema), serviceController.create);
router.put('/:id', authenticate, validate(updateServiceSchema), serviceController.update);
router.delete('/:id', authenticate, serviceController.remove);

module.exports = router;
