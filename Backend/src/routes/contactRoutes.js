const express = require('express');
const contactController = require('../controllers/contactController');
const authenticate = require('../middlewares/authenticate');
const validate = require('../middlewares/validate');
const { contactLimiter } = require('../middlewares/rateLimiter');
const { createContactMessageSchema } = require('../validations/contactValidation');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Contact
 *   description: Contact form submissions and inbox management
 */

/**
 * @swagger
 * /contact:
 *   post:
 *     summary: Submit the contact form (public, rate-limited)
 *     tags: [Contact]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ContactMessage'
 *     responses:
 *       201:
 *         description: Message sent successfully
 *       429:
 *         description: Too many messages sent
 *   get:
 *     summary: Get all contact messages (admin only)
 *     tags: [Contact]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [unread, read, replied, archived]
 *     responses:
 *       200:
 *         description: List of contact messages
 */
router.post(
  '/',
  contactLimiter,
  validate(createContactMessageSchema),
  contactController.submitMessage
);

router.get('/', authenticate, contactController.getAllMessages);

/**
 * @swagger
 * /contact/{id}:
 *   get:
 *     summary: Get a single contact message
 *     tags: [Contact]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Message found
 *   delete:
 *     summary: Delete a contact message
 *     tags: [Contact]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Message deleted successfully
 */
router.get('/:id', authenticate, contactController.getMessageById);
router.patch('/:id/read', authenticate, contactController.markAsRead);
router.patch('/:id/status', authenticate, contactController.updateStatus);
router.delete('/:id', authenticate, contactController.deleteMessage);

module.exports = router;
