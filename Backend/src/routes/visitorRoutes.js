const express = require('express');
const visitorController = require('../controllers/visitorController');

const router = express.Router();

router.post('/', visitorController.recordVisit);

module.exports = router;
