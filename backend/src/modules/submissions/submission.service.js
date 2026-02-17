const Submission = require('./submission.model');
const Bug = require('../bugs/bug.model');
const Reward = require('../rewards/reward.model');
const userService = require('../users/user.service');

class SubmissionService {
  // Create submission
  async createSubmission(submissionData, submitterId) {
    const { bugId, description, proof } = submissionData;

    // Check if bug exists
    const bug = await Bug.findByPk(bugId);
    if (!bug) {
      throw new Error('Bug not found');
    }

    // Check if bug is still open
    if (bug.status === 'Closed') {
      throw new Error('Cannot submit for a closed bug');
    }

    // Check if user already submitted
    const existingSubmission = await Submission.findOne({
      where: { bugId, submitterId }
    });

    if (existingSubmission) {
      throw new Error('You have already submitted for this bug');
    }

    const submission = await Submission.create({
      bugId,
      submitterId,
      description,
      proof: proof || null
    });

    // Update bug submission count
    await bug.increment('submissionCount');

    return submission;
  }

  // Get submissions by bug
  async getSubmissionsByBug(bugId) {
    const bug = await Bug.findByPk(bugId);
    if (!bug) {
      throw new Error('Bug not found');
    }

    const submissions = await Submission.findAll({
      where: { bugId },
      include: [
        { 
          association: 'submitter', 
          attributes: ['id', 'name', 'email'],
          required: false
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    return submissions;
  }

  // Get submission by ID
  async getSubmissionById(submissionId) {
    const submission = await Submission.findByPk(submissionId, {
      include: [
        { 
          association: 'submitter', 
          attributes: ['id', 'name', 'email'],
          required: false
        },
        { 
          association: 'bug', 
          attributes: ['id', 'title', 'bountyAmount'],
          required: false
        }
      ]
    });

    if (!submission) {
      throw new Error('Submission not found');
    }

    return submission;
  }

  // Get user's submissions
  async getMySubmissions(submitterId) {
    const submissions = await Submission.findAll({
      where: { submitterId },
      include: [
        { 
          association: 'bug', 
          attributes: ['id', 'title', 'bountyAmount', 'status'],
          required: false
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    return submissions;
  }

  // Update submission
  async updateSubmission(submissionId, updateData, submitterId) {
    const submission = await Submission.findByPk(submissionId);
    if (!submission) {
      throw new Error('Submission not found');
    }

    // Check if user is the submitter
    if (submission.submitterId !== submitterId) {
      throw new Error('Only submitter can update the submission');
    }

    // Cannot update non-pending submissions
    if (submission.status !== 'Pending') {
      throw new Error('Cannot update submission after review');
    }

    const { description, proof } = updateData;

    await submission.update({
      description: description || submission.description,
      proof: proof || submission.proof
    });

    return submission;
  }

  // Delete submission
  async deleteSubmission(submissionId, submitterId) {
    const submission = await Submission.findByPk(submissionId);
    if (!submission) {
      throw new Error('Submission not found');
    }

    // Check if user is the submitter
    if (submission.submitterId !== submitterId) {
      throw new Error('Only submitter can delete the submission');
    }

    // Cannot delete reviewed submissions
    if (submission.status !== 'Pending') {
      throw new Error('Cannot delete submission after review');
    }

    const bugId = submission.bugId;
    await submission.destroy();

    // Update bug submission count
    const bug = await Bug.findByPk(bugId);
    if (bug && bug.submissionCount > 0) {
      await bug.decrement('submissionCount');
    }

    return { message: 'Submission deleted successfully' };
  }

  // Approve submission
  async approveSubmission(submissionId, approvalData, userId) {
    const submission = await Submission.findByPk(submissionId, {
      include: [{ association: 'bug', required: false }]
    });

    if (!submission) {
      throw new Error('Submission not found');
    }

    const bug = submission.bug;

    // Check if user is the bug creator
    if (bug.creatorId !== userId) {
      throw new Error('Only bug creator can approve submissions');
    }

    // Check if bug is closed
    if (bug.status === 'Closed') {
      throw new Error('Cannot approve submission for a closed bug');
    }

    const { feedback, rating } = approvalData;

    // Update submission
    await submission.update({
      status: 'Approved',
      isWinner: true,
      feedback,
      rating
    });

    // Update bug
    await bug.update({
      winnerId: submission.submitterId,
      status: 'Closed'
    });

    // Update winner's stats
    await userService.updateUserEarnings(submission.submitterId, bug.bountyAmount);

    // Create reward record
    const reward = await Reward.create({
      bugId: bug.id,
      userId: submission.submitterId,
      amount: bug.bountyAmount,
      status: 'Pending'
    });

    return {
      submission,
      reward
    };
  }

  // Reject submission
  async rejectSubmission(submissionId, rejectData, userId) {
    const submission = await Submission.findByPk(submissionId, {
      include: [{ association: 'bug', required: false }]
    });

    if (!submission) {
      throw new Error('Submission not found');
    }

    const bug = submission.bug;

    // Check if user is the bug creator
    if (bug.creatorId !== userId) {
      throw new Error('Only bug creator can reject submissions');
    }

    // Cannot reject non-pending submissions
    if (submission.status !== 'Pending') {
      throw new Error('Can only reject pending submissions');
    }

    const { feedback } = rejectData;

    await submission.update({
      status: 'Rejected',
      feedback
    });

    return submission;
  }
}

module.exports = new SubmissionService();
