/**
 * @swagger
 * components:
 *   schemas:
 *     ApiErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         statusCode:
 *           type: integer
 *           example: 400
 *         message:
 *           type: string
 *           example: Validation failed
 *
 *     Admin:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         role:
 *           type: string
 *           enum: [SUPER_ADMIN, ADMIN]
 *         isActive:
 *           type: boolean
 *
 *     Project:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         title:
 *           type: string
 *         slug:
 *           type: string
 *         description:
 *           type: string
 *         techStack:
 *           type: array
 *           items:
 *             type: string
 *         githubUrl:
 *           type: string
 *         liveUrl:
 *           type: string
 *         thumbnail:
 *           type: string
 *         galleryImages:
 *           type: array
 *           items:
 *             type: string
 *         featured:
 *           type: boolean
 *         status:
 *           type: string
 *           enum: [completed, in-progress, archived]
 *
 *     Skill:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         name:
 *           type: string
 *         category:
 *           type: string
 *           enum: [frontend, backend, database, devops, tools]
 *         proficiency:
 *           type: number
 *
 *     ContactMessage:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         phone:
 *           type: string
 *         subject:
 *           type: string
 *         message:
 *           type: string
 */
