const express = require('express');
const router = express.Router();
const bugController = require('./bug.controller');
const bugValidationSchema = require('./bug.validation');
const { authenticateToken } = require('../../middlewares/auth.middleware');
const { validate } = require('../../middlewares/validate.middleware');

/**
 * @swagger
 * /bugs:
 *   get:
 *     summary: Get all bugs with pagination
 *     tags:
 *       - Bugs
 *     parameters:
 *       - name: page
 *         in: query
 *         schema:
 *           type: integer
 *         description: Page number (default 1)
 *       - name: limit
 *         in: query
 *         schema:
 *           type: integer
 *         description: Items per page (default 10)
 *     responses:
 *       200:
 *         description: List of bugs
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 bugs:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Bug'
 *                 total:
 *                   type: integer
 */
router.get('/', (req, res) => bugController.getAllBugs(req, res));

/**
 * @swagger
 * /bugs/search:
 *   get:
 *     summary: Search bugs by title or description
 *     tags:
 *       - Bugs
 *     parameters:
 *       - name: query
 *         in: query
 *         required: true
 *         schema:
 *           type: string
 *       - name: severity
 *         in: query
 *         schema:
 *           type: string
 *           enum: [Low, Medium, High, Critical]
 *       - name: status
 *         in: query
 *         schema:
 *           type: string
 *           enum: [Open, In Review, Closed]
 *     responses:
 *       200:
 *         description: Search results
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Bug'
 */
router.get('/search', (req, res) => bugController.searchBugs(req, res));

/**
 * @swagger
 * /bugs/{bugId}:
 *   get:
 *     summary: Get bug by ID
 *     tags:
 *       - Bugs
 *     parameters:
 *       - name: bugId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Bug details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bug'
 *       404:
 *         description: Bug not found
 */
router.get('/:bugId', (req, res) => bugController.getBugById(req, res));

/**
 * @swagger
 * /bugs:
 *   post:
 *     summary: Create a new bug
 *     tags:
 *       - Bugs
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - severity
 *               - bountyAmount
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Cross-Site Scripting (XSS) in search bar"
 *               description:
 *                 type: string
 *                 example: "The search functionality is vulnerable to XSS attacks"
 *               category:
 *                 type: string
 *               severity:
 *                 type: string
 *                 enum: [Low, Medium, High, Critical]
 *               bountyAmount:
 *                 type: number
 *                 example: 500
 *     responses:
 *       201:
 *         description: Bug created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bug'
 */
router.post('/', authenticateToken, validate(bugValidationSchema.createBug), (req, res) => bugController.createBug(req, res));

/**
 * @swagger
 * /bugs/{bugId}:
 *   put:
 *     summary: Update a bug
 *     tags:
 *       - Bugs
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: bugId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               severity:
 *                 type: string
 *                 enum: [Low, Medium, High, Critical]
 *               status:
 *                 type: string
 *                 enum: [Open, In Review, Closed]
 *               bountyAmount:
 *                 type: number
 *     responses:
 *       200:
 *         description: Bug updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bug'
 */
router.put('/:bugId', authenticateToken, validate(bugValidationSchema.updateBug), (req, res) => bugController.updateBug(req, res));

/**
 * @swagger
 * /bugs/{bugId}:
 *   delete:
 *     summary: Delete a bug
 *     tags:
 *       - Bugs
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: bugId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Bug deleted
 *       404:
 *         description: Bug not found
 */
router.delete('/:bugId', authenticateToken, (req, res) => bugController.deleteBug(req, res));

/**
 * @swagger
 * /bugs/user/my-bugs:
 *   get:
 *     summary: Get current user's bugs
 *     tags:
 *       - Bugs
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User's bugs
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Bug'
 */
router.get('/user/my-bugs', authenticateToken, (req, res) => bugController.getMyBugs(req, res));

module.exports = router;

