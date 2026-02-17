const User = require('./user.model');
const jwt = require('jsonwebtoken');

class UserService {
  // Register new user
  async registerUser(userData) {
    const { name, email, password } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new Error('Email already registered');
    }

    const user = await User.create({
      name,
      email,
      password
    });

    return this.formatUserResponse(user);
  }

  // Login user
  async loginUser(email, password) {
    const user = await User.findOne({ where: { email } });
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    return this.formatUserResponse(user);
  }

  // Generate JWT token
  generateToken(userId, email) {
    return jwt.sign(
      { id: userId, email },
      process.env.JWT_SECRET || 'your_jwt_secret',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );
  }

  // Get user profile
  async getUserProfile(userId) {
    const user = await User.findByPk(userId, {
      attributes: { exclude: ['password'] },
      include: [
        { 
          association: 'postedBugs', 
          attributes: ['id', 'title', 'bountyAmount', 'status'],
          required: false
        },
        { 
          association: 'wonBugs', 
          attributes: ['id', 'title', 'bountyAmount'],
          required: false
        }
      ]
    });

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  // Update user profile
  async updateUserProfile(userId, updateData) {
    const { name, email } = updateData;

    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Check if email is already taken
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        throw new Error('Email already in use');
      }
    }

    await user.update({
      name: name || user.name,
      email: email || user.email
    });

    return this.formatUserResponse(user);
  }

  // Get all users
  async getAllUsers() {
    return await User.findAll({
      attributes: { exclude: ['password'] },
      order: [['createdAt', 'DESC']]
    });
  }

  // Get user by ID
  async getUserById(userId) {
    const user = await User.findByPk(userId, {
      attributes: { exclude: ['password'] },
      include: [
        { 
          association: 'postedBugs', 
          attributes: ['id', 'title', 'bountyAmount'],
          required: false
        },
        { 
          association: 'wonBugs', 
          attributes: ['id', 'title', 'bountyAmount'],
          required: false
        }
      ]
    });

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  // Update user earnings (called by reward module)
  async updateUserEarnings(userId, amount) {
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error('User not found');
    }

    await user.increment('totalEarnings', { by: parseFloat(amount) });
    await user.increment('bugsResolved');

    return user;
  }

  // Increment bugs posted
  async incrementBugsPosted(userId) {
    const user = await User.findByPk(userId);
    if (user) {
      await user.increment('bugsPosted');
    }
  }

  // Decrement bugs posted
  async decrementBugsPosted(userId) {
    const user = await User.findByPk(userId);
    if (user && user.bugsPosted > 0) {
      await user.decrement('bugsPosted');
    }
  }

  // Helper function to format user response
  formatUserResponse(user) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      totalEarnings: user.totalEarnings,
      bugsPosted: user.bugsPosted,
      bugsResolved: user.bugsResolved,
      isActive: user.isActive
    };
  }
}

module.exports = new UserService();
