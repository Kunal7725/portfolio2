const express = require('express');
const profileController = require('../controllers/profileController');
const authenticate = require('../middlewares/authenticate');
const validate = require('../middlewares/validate');
const { updateProfileSchema } = require('../validations/profileValidation');

const router = express.Router();

router.get('/', profileController.getProfile);
router.put('/', authenticate, validate(updateProfileSchema), profileController.updateProfile);

module.exports = router;
