const express = require('express');
const projectController = require('../controllers/projectController');
const authenticate = require('../middlewares/authenticate');
const validate = require('../middlewares/validate');
const { createProjectSchema, updateProjectSchema } = require('../validations/projectValidation');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Projects
 *   description: Portfolio project management
 */

/**
 * @swagger
 * /projects:
 *   get:
 *     summary: Get all projects
 *     tags: [Projects]
 *     responses:
 *       200:
 *         description: List of projects
 *   post:
 *     summary: Create a new project
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Project'
 *     responses:
 *       201:
 *         description: Project created successfully
 */
router.get('/', projectController.getAll);
router.post('/', authenticate, validate(createProjectSchema), projectController.create);

/**
 * @swagger
 * /projects/featured:
 *   get:
 *     summary: Get featured projects only
 *     tags: [Projects]
 *     responses:
 *       200:
 *         description: List of featured projects
 */
router.get('/featured', projectController.getFeatured);

/**
 * @swagger
 * /projects/slug/{slug}:
 *   get:
 *     summary: Get a single project by its slug
 *     tags: [Projects]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Project found
 *       404:
 *         description: Project not found
 */
router.get('/slug/:slug', projectController.getBySlug);

/**
 * @swagger
 * /projects/{id}:
 *   get:
 *     summary: Get a single project by id
 *     tags: [Projects]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Project found
 *       404:
 *         description: Project not found
 *   put:
 *     summary: Update a project
 *     tags: [Projects]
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
 *         description: Project updated successfully
 *   delete:
 *     summary: Delete a project
 *     tags: [Projects]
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
 *         description: Project deleted successfully
 */
router.get('/:id', projectController.getOne);
router.put('/:id', authenticate, validate(updateProjectSchema), projectController.update);
router.delete('/:id', authenticate, projectController.remove);

module.exports = router;
