const Bug = require('./bug.model');
const User = require('../users/user.model');
const { Op } = require('sequelize');
const userService = require('../users/user.service');

class BugService {
  // Create a new bug
  async createBug(bugData, creatorId) {
    const { title, description, bountyAmount, category, severity } = bugData;

    const bug = await Bug.create({
      title,
      description,
      bountyAmount,
      category,
      severity,
      creatorId
    });

    await userService.incrementBugsPosted(creatorId);

    return bug;
  }

  // Get all bugs with filtering and pagination
  async getAllBugs(filters) {
    const { status, severity, category, page = 1, limit = 10 } = filters;
    const offset = (page - 1) * limit;

    const where = {};
    if (status) where.status = status;
    if (severity) where.severity = severity;
    if (category) where.category = category;

    const { count, rows: bugs } = await Bug.findAndCountAll({
      where,
      include: [
        { 
          association: 'creator', 
          attributes: ['id', 'name', 'email'],
          required: false
        },
        { 
          association: 'submissions',
          attributes: ['id', 'status'],
          required: false
        }
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    return {
      totalBugs: count,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      bugs
    };
  }

  // Get bug by ID
  async getBugById(bugId) {
    const bug = await Bug.findByPk(bugId, {
      include: [
        { 
          association: 'creator', 
          attributes: ['id', 'name', 'email'],
          required: false
        },
        { 
          association: 'submissions',
          include: [{ 
            association: 'submitter', 
            attributes: ['id', 'name'],
            required: false
          }],
          required: false
        },
        { 
          association: 'winner', 
          attributes: ['id', 'name', 'email'],
          required: false
        }
      ]
    });

    if (!bug) {
      throw new Error('Bug not found');
    }

    return bug;
  }

  // Update bug
  async updateBug(bugId, updateData, userId) {
    const bug = await Bug.findByPk(bugId);
    if (!bug) {
      throw new Error('Bug not found');
    }

    // Check if user is the creator
    if (bug.creatorId !== userId) {
      throw new Error('Only bug creator can update the bug');
    }

    // Cannot update closed bugs
    if (bug.status === 'Closed') {
      throw new Error('Cannot update a closed bug');
    }

    const { title, description, bountyAmount, severity, category } = updateData;

    await bug.update({
      title: title || bug.title,
      description: description || bug.description,
      bountyAmount: bountyAmount || bug.bountyAmount,
      severity: severity || bug.severity,
      category: category || bug.category
    });

    return bug;
  }

  // Delete bug
  async deleteBug(bugId, userId) {
    const bug = await Bug.findByPk(bugId);
    if (!bug) {
      throw new Error('Bug not found');
    }

    // Check if user is the creator
    if (bug.creatorId !== userId) {
      throw new Error('Only bug creator can delete the bug');
    }

    // Cannot delete closed bugs
    if (bug.status === 'Closed' && bug.isRewarded) {
      throw new Error('Cannot delete a closed and rewarded bug');
    }

    await bug.destroy();
    await userService.decrementBugsPosted(userId);

    return { message: 'Bug deleted successfully' };
  }

  // Get user's bugs
  async getMyBugs(userId) {
    const bugs = await Bug.findAll({
      where: { creatorId: userId },
      include: [
        { 
          association: 'submissions',
          attributes: ['id', 'status', 'createdAt'],
          required: false
        },
        { 
          association: 'winner', 
          attributes: ['id', 'name'],
          required: false
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    return bugs;
  }

  // Search bugs
  async searchBugs(searchParams) {
    const { keyword, minBounty, maxBounty } = searchParams;
    const where = {};

    if (keyword) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${keyword}%` } },
        { description: { [Op.iLike]: `%${keyword}%` } }
      ];
    }

    if (minBounty) {
      where.bountyAmount = { [Op.gte]: parseFloat(minBounty) };
    }

    if (maxBounty) {
      where.bountyAmount = { ...where.bountyAmount, [Op.lte]: parseFloat(maxBounty) };
    }

    const bugs = await Bug.findAll({
      where,
      include: [{ 
        association: 'creator', 
        attributes: ['id', 'name'],
        required: false
      }],
      order: [['bountyAmount', 'DESC']]
    });

    return {
      count: bugs.length,
      bugs
    };
  }
}

module.exports = new BugService();
