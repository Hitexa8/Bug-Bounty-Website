const rewardService = require('./reward.service');

class RewardController {
  // Get user's rewards
  async getUserRewards(req, res) {
    try {
      const rewards = await rewardService.getUserRewards(req.user.id);
      res.status(200).json({
        message: 'User rewards fetched successfully',
        count: rewards.length,
        rewards
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Get reward by ID
  async getRewardById(req, res) {
    try {
      const reward = await rewardService.getRewardById(req.params.rewardId);
      res.status(200).json({
        message: 'Reward fetched successfully',
        reward
      });
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  // Get all pending rewards (admin)
  async getPendingRewards(req, res) {
    try {
      const rewards = await rewardService.getPendingRewards();
      res.status(200).json({
        message: 'Pending rewards fetched successfully',
        count: rewards.length,
        rewards
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Update reward status (admin)
  async updateRewardStatus(req, res) {
    try {
      const { status, paymentMethod, paymentId, notes } = req.body;

      if (!status) {
        return res.status(400).json({ error: 'Status is required' });
      }

      const reward = await rewardService.updateRewardStatus(
        req.params.rewardId,
        status,
        { paymentMethod, paymentId, notes }
      );

      res.status(200).json({
        message: 'Reward status updated successfully',
        reward
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // Get reward summary
  async getRewardSummary(req, res) {
    try {
      const summary = await rewardService.getRewardSummary(req.user.id);
      res.status(200).json({
        message: 'Reward summary fetched successfully',
        summary
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new RewardController();
