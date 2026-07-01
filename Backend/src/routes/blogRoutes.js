const express = require('express');
const blogController = require('../controllers/blogController');
const authenticate = require('../middlewares/authenticate');
const validate = require('../middlewares/validate');
const { createBlogSchema, updateBlogSchema } = require('../validations/blogValidation');

const router = express.Router();

router.get('/', blogController.getAll);
router.get('/published', blogController.getPublished);
router.get('/slug/:slug', blogController.getBySlug);
router.get('/:id', blogController.getOne);

router.post('/', authenticate, validate(createBlogSchema), blogController.create);
router.put('/:id', authenticate, validate(updateBlogSchema), blogController.update);
router.delete('/:id', authenticate, blogController.remove);

module.exports = router;
