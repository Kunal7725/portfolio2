const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const authenticate = require('../middlewares/authenticate');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Aggregated stats and activity feed for the admin dashboard
 */

/**
 * @swagger
 * /dashboard/stats:
 *   get:
 *     summary: Get total counts (projects, skills, visitors, messages)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard stats returned
 */
router.get('/stats', authenticate, dashboardController.getStats);

/**
 * @swagger
 * /dashboard/overview:
 *   get:
 *     summary: Get stats plus the recent activity feed
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard overview returned
 */
router.get('/overview', authenticate, dashboardController.getOverview);

module.exports = router;
