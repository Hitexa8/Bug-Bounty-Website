const submissionService = require('./submission.service');

class SubmissionController {
  // Create submission
  async createSubmission(req, res) {
    try {
      const submission = await submissionService.createSubmission(req.body, req.user.id);
      res.status(201).json({
        message: 'Submission created successfully',
        submission
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // Get submissions by bug
  async getSubmissionsByBug(req, res) {
    try {
      const submissions = await submissionService.getSubmissionsByBug(req.params.bugId);
      res.status(200).json({
        message: 'Submissions fetched successfully',
        count: submissions.length,
        submissions
      });
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  // Get submission by ID
  async getSubmissionById(req, res) {
    try {
      const submission = await submissionService.getSubmissionById(req.params.submissionId);
      res.status(200).json({
        message: 'Submission fetched successfully',
        submission
      });
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  // Get my submissions
  async getMySubmissions(req, res) {
    try {
      const submissions = await submissionService.getMySubmissions(req.user.id);
      res.status(200).json({
        message: 'Your submissions fetched successfully',
        count: submissions.length,
        submissions
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Update submission
  async updateSubmission(req, res) {
    try {
      const submission = await submissionService.updateSubmission(
        req.params.submissionId,
        req.body,
        req.user.id
      );
      res.status(200).json({
        message: 'Submission updated successfully',
        submission
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete submission
  async deleteSubmission(req, res) {
    try {
      const result = await submissionService.deleteSubmission(req.params.submissionId, req.user.id);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // Approve submission
  async approveSubmission(req, res) {
    try {
      const result = await submissionService.approveSubmission(
        req.params.submissionId,
        req.body,
        req.user.id
      );
      res.status(200).json({
        message: 'Submission approved successfully',
        ...result
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // Reject submission
  async rejectSubmission(req, res) {
    try {
      const submission = await submissionService.rejectSubmission(
        req.params.submissionId,
        req.body,
        req.user.id
      );
      res.status(200).json({
        message: 'Submission rejected successfully',
        submission
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = new SubmissionController();
