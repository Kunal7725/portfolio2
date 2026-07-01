const express = require('express');
const testimonialController = require('../controllers/testimonialController');
const authenticate = require('../middlewares/authenticate');
const validate = require('../middlewares/validate');
const {
  createTestimonialSchema,
  updateTestimonialSchema,
} = require('../validations/testimonialValidation');

const router = express.Router();

router.get('/', testimonialController.getAll);
router.get('/approved', testimonialController.getApproved);
router.get('/:id', testimonialController.getOne);

router.post('/', validate(createTestimonialSchema), testimonialController.create);
router.put('/:id', authenticate, validate(updateTestimonialSchema), testimonialController.update);
router.delete('/:id', authenticate, testimonialController.remove);

module.exports = router;
