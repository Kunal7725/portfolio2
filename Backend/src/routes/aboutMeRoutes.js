const express = require('express');
const aboutMeController = require('../controllers/aboutMeController');
const authenticate = require('../middlewares/authenticate');
const validate = require('../middlewares/validate');
const { updateAboutMeSchema } = require('../validations/profileValidation');

const router = express.Router();

router.get('/', aboutMeController.getAboutMe);
router.put('/', authenticate, validate(updateAboutMeSchema), aboutMeController.updateAboutMe);

module.exports = router;
