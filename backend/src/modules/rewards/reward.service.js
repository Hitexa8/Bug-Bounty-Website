const Reward = require('./reward.model');
const Bug = require('../bugs/bug.model');

class RewardService {
  // Get user's rewards
  async getUserRewards(userId) {
    const rewards = await Reward.findAll({
      where: { userId },
      include: [
        { 
          association: 'bug', 
          attributes: ['id', 'title', 'bountyAmount'],
          required: false
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    return rewards;
  }

  // Get reward by ID
  async getRewardById(rewardId) {
    const reward = await Reward.findByPk(rewardId, {
      include: [
        { 
          association: 'bug', 
          attributes: ['id', 'title', 'bountyAmount'],
          required: false
        },
        { 
          association: 'user', 
          attributes: ['id', 'name', 'email'],
          required: false
        }
      ]
    });

    if (!reward) {
      throw new Error('Reward not found');
    }

    return reward;
  }

  // Get all pending rewards
  async getPendingRewards() {
    const rewards = await Reward.findAll({
      where: { status: 'Pending' },
      include: [
        { 
          association: 'user', 
          attributes: ['id', 'name', 'email'],
          required: false
        },
        { 
          association: 'bug', 
          attributes: ['id', 'title'],
          required: false
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    return rewards;
  }

  // Update reward status
  async updateRewardStatus(rewardId, status, paymentDetails = {}) {
    const reward = await Reward.findByPk(rewardId);
    if (!reward) {
      throw new Error('Reward not found');
    }

    const updateData = { status };

    if (paymentDetails.paymentMethod) {
      updateData.paymentMethod = paymentDetails.paymentMethod;
    }

    if (paymentDetails.paymentId) {
      updateData.paymentId = paymentDetails.paymentId;
    }

    if (paymentDetails.notes) {
      updateData.notes = paymentDetails.notes;
    }

    if (status === 'Completed') {
      updateData.claimedAt = new Date();
    }

    await reward.update(updateData);

    return reward;
  }

  // Get reward summary
  async getRewardSummary(userId) {
    const rewards = await Reward.findAll({
      where: { userId },
      attributes: ['status']
    });

    const summary = {
      totalPending: rewards.filter(r => r.status === 'Pending').length,
      totalProcessing: rewards.filter(r => r.status === 'Processing').length,
      totalCompleted: rewards.filter(r => r.status === 'Completed').length,
      totalFailed: rewards.filter(r => r.status === 'Failed').length
    };

    return summary;
  }
}

module.exports = new RewardService();
