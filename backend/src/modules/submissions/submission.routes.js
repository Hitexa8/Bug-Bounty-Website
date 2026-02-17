const express = require('express');
const router = express.Router();
const submissionController = require('./submission.controller');
const submissionValidationSchema = require('./submission.validation');
const { authenticateToken } = require('../../middlewares/auth.middleware');
const { validate } = require('../../middlewares/validate.middleware');

/**
 * @swagger
 * /submissions:
 *   post:
 *     summary: Create a new bug submission
 *     tags:
 *       - Submissions
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - description
 *               - bugId
 *             properties:
 *               description:
 *                 type: string
 *                 example: "Found XSS vulnerability in search bar"
 *               bugId:
 *                 type: string
 *                 format: uuid
 *               proof:
 *                 type: object
 *                 description: "JSON object with proof (image URLs, video links, etc.)"
 *                 example: { "images": ["url1", "url2"], "description": "proof details" }
 *     responses:
 *       201:
 *         description: Submission created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Submission'
 */
router.post('/', authenticateToken, validate(submissionValidationSchema.createSubmission), (req, res) => submissionController.createSubmission(req, res));

/**
 * @swagger
 * /submissions/bug/{bugId}:
 *   get:
 *     summary: Get submissions for a specific bug
 *     tags:
 *       - Submissions
 *     parameters:
 *       - name: bugId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: List of submissions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Submission'
 */
router.get('/bug/:bugId', (req, res) => submissionController.getSubmissionsByBug(req, res));

/**
 * @swagger
 * /submissions/{submissionId}:
 *   get:
 *     summary: Get submission by ID
 *     tags:
 *       - Submissions
 *     parameters:
 *       - name: submissionId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Submission details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Submission'
 *       404:
 *         description: Submission not found
 */
router.get('/:submissionId', (req, res) => submissionController.getSubmissionById(req, res));

/**
 * @swagger
 * /submissions/user/my-submissions:
 *   get:
 *     summary: Get current user's submissions
 *     tags:
 *       - Submissions
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User's submissions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Submission'
 */
router.get('/user/my-submissions', authenticateToken, (req, res) => submissionController.getMySubmissions(req, res));

/**
 * @swagger
 * /submissions/{submissionId}:
 *   put:
 *     summary: Update a submission
 *     tags:
 *       - Submissions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: submissionId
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
 *               description:
 *                 type: string
 *               proof:
 *                 type: object
 *                 description: "JSON object with proof details"
 *     responses:
 *       200:
 *         description: Submission updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Submission'
 */
router.put('/:submissionId', authenticateToken, validate(submissionValidationSchema.updateSubmission), (req, res) => submissionController.updateSubmission(req, res));

/**
 * @swagger
 * /submissions/{submissionId}:
 *   delete:
 *     summary: Delete a submission
 *     tags:
 *       - Submissions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: submissionId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Submission deleted
 *       404:
 *         description: Submission not found
 */
router.delete('/:submissionId', authenticateToken, (req, res) => submissionController.deleteSubmission(req, res));

/**
 * @swagger
 * /submissions/{submissionId}/approve:
 *   post:
 *     summary: Approve a submission
 *     tags:
 *       - Submissions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: submissionId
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
 *               feedback:
 *                 type: string
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *     responses:
 *       200:
 *         description: Submission approved
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Submission'
 */
router.post('/:submissionId/approve', authenticateToken, validate(submissionValidationSchema.approveSubmission), (req, res) => submissionController.approveSubmission(req, res));

/**
 * @swagger
 * /submissions/{submissionId}/reject:
 *   post:
 *     summary: Reject a submission
 *     tags:
 *       - Submissions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: submissionId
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
 *               feedback:
 *                 type: string
 *     responses:
 *       200:
 *         description: Submission rejected
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Submission'
 */
router.post('/:submissionId/reject', authenticateToken, validate(submissionValidationSchema.rejectSubmission), (req, res) => submissionController.rejectSubmission(req, res));

module.exports = router;

