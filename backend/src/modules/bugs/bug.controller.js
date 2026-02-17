const bugService = require('./bug.service');

class BugController {
  // Create bug
  async createBug(req, res) {
    try {
      const bug = await bugService.createBug(req.body, req.user.id);
      res.status(201).json({
        message: 'Bug posted successfully',
        bug
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Get all bugs
  async getAllBugs(req, res) {
    try {
      const { status, severity, category, page, limit } = req.query;
      const result = await bugService.getAllBugs({ status, severity, category, page, limit });

      res.status(200).json({
        message: 'Bugs fetched successfully',
        ...result
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Get bug by ID
  async getBugById(req, res) {
    try {
      const bug = await bugService.getBugById(req.params.bugId);
      res.status(200).json({
        message: 'Bug details fetched successfully',
        bug
      });
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  // Update bug
  async updateBug(req, res) {
    try {
      const bug = await bugService.updateBug(req.params.bugId, req.body, req.user.id);
      res.status(200).json({
        message: 'Bug updated successfully',
        bug
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete bug
  async deleteBug(req, res) {
    try {
      const result = await bugService.deleteBug(req.params.bugId, req.user.id);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // Get user's bugs
  async getMyBugs(req, res) {
    try {
      const bugs = await bugService.getMyBugs(req.user.id);
      res.status(200).json({
        message: 'Your bugs fetched successfully',
        count: bugs.length,
        bugs
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Search bugs
  async searchBugs(req, res) {
    try {
      const { keyword, minBounty, maxBounty } = req.query;
      const result = await bugService.searchBugs({ keyword, minBounty, maxBounty });

      res.status(200).json({
        message: 'Bugs found',
        ...result
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new BugController();
