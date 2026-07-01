const express = require('express');
const skillController = require('../controllers/skillController');
const authenticate = require('../middlewares/authenticate');
const validate = require('../middlewares/validate');
const { createSkillSchema, updateSkillSchema } = require('../validations/skillValidation');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Skills
 *   description: Technical skills grouped by category
 */

/**
 * @swagger
 * /skills:
 *   get:
 *     summary: Get all skills
 *     tags: [Skills]
 *     responses:
 *       200:
 *         description: Flat list of all skills
 *   post:
 *     summary: Add a new skill
 *     tags: [Skills]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Skill'
 *     responses:
 *       201:
 *         description: Skill created successfully
 */
router.get('/', skillController.getAll);
router.post('/', authenticate, validate(createSkillSchema), skillController.create);

/**
 * @swagger
 * /skills/grouped:
 *   get:
 *     summary: Get skills grouped by category (frontend, backend, database, devops, tools)
 *     tags: [Skills]
 *     responses:
 *       200:
 *         description: Skills grouped by category
 */
router.get('/grouped', skillController.getGrouped);

/**
 * @swagger
 * /skills/{id}:
 *   get:
 *     summary: Get a single skill by id
 *     tags: [Skills]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Skill found
 *   put:
 *     summary: Update a skill
 *     tags: [Skills]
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
 *         description: Skill updated successfully
 *   delete:
 *     summary: Delete a skill
 *     tags: [Skills]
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
 *         description: Skill deleted successfully
 */
router.get('/:id', skillController.getOne);
router.put('/:id', authenticate, validate(updateSkillSchema), skillController.update);
router.delete('/:id', authenticate, skillController.remove);

module.exports = router;
