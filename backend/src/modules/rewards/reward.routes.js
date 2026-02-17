const express = require('express');
const router = express.Router();
const rewardController = require('./reward.controller');
const rewardValidationSchema = require('./reward.validation');
const { authenticateToken } = require('../../middlewares/auth.middleware');
const { validate } = require('../../middlewares/validate.middleware');

/**
 * @swagger
 * /rewards/user/my-rewards:
 *   get:
 *     summary: Get current user's rewards
 *     tags:
 *       - Rewards
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: status
 *         in: query
 *         schema:
 *           type: string
 *           enum: [Pending, Processing, Completed, Failed]
 *       - name: page
 *         in: query
 *         schema:
 *           type: integer
 *       - name: limit
 *         in: query
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User's rewards with pagination
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 rewards:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Reward'
 *                 total:
 *                   type: integer
 */
router.get('/user/my-rewards', authenticateToken, (req, res) => rewardController.getUserRewards(req, res));

/**
 * @swagger
 * /rewards/{rewardId}:
 *   get:
 *     summary: Get reward by ID
 *     tags:
 *       - Rewards
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: rewardId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Reward details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reward'
 *       404:
 *         description: Reward not found
 */
router.get('/:rewardId', authenticateToken, (req, res) => rewardController.getRewardById(req, res));

/**
 * @swagger
 * /rewards/user/summary:
 *   get:
 *     summary: Get user's reward summary (total earned, pending, etc.)
 *     tags:
 *       - Rewards
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Reward summary
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalEarned:
 *                   type: number
 *                 totalPending:
 *                   type: number
 *                 totalWithdrawn:
 *                   type: number
 *                 rewardCount:
 *                   type: integer
 */
router.get('/user/summary', authenticateToken, (req, res) => rewardController.getRewardSummary(req, res));

/**
 * @swagger
 * /rewards/admin/pending:
 *   get:
 *     summary: Get all pending rewards (Admin only)
 *     tags:
 *       - Rewards
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: page
 *         in: query
 *         schema:
 *           type: integer
 *       - name: limit
 *         in: query
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pending rewards
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 rewards:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Reward'
 *                 total:
 *                   type: integer
 */
router.get('/admin/pending', authenticateToken, (req, res) => rewardController.getPendingRewards(req, res));

/**
 * @swagger
 * /rewards/{rewardId}/status:
 *   put:
 *     summary: Update reward status (Admin only)
 *     tags:
 *       - Rewards
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: rewardId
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
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [Pending, Processing, Completed, Failed]
 *               transactionId:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Reward status updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reward'
 *       404:
 *         description: Reward not found
 */
router.put('/:rewardId/status', authenticateToken, validate(rewardValidationSchema.updateRewardStatus), (req, res) => rewardController.updateRewardStatus(req, res));

module.exports = router;

