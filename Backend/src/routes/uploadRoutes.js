const express = require('express');
const uploadController = require('../controllers/uploadController');
const authenticate = require('../middlewares/authenticate');
const { upload, setUploadFolder } = require('../middlewares/upload');

const router = express.Router();

router.post(
  '/projects',
  authenticate,
  setUploadFolder('projects'),
  upload.single('image'),
  uploadController.uploadFile
);

router.post(
  '/profile',
  authenticate,
  setUploadFolder('profile'),
  upload.single('image'),
  uploadController.uploadFile
);

router.post(
  '/blogs',
  authenticate,
  setUploadFolder('blogs'),
  upload.single('image'),
  uploadController.uploadFile
);

router.post(
  '/certifications',
  authenticate,
  setUploadFolder('certifications'),
  upload.single('image'),
  uploadController.uploadFile
);

module.exports = router;
