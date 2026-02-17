const userService = require('./user.service');

class UserController {
  // Register user
  async register(req, res) {
    try {
      const user = await userService.registerUser(req.body);
      const token = userService.generateToken(user.id, user.email);

      res.status(201).json({
        message: 'User registered successfully',
        token,
        user
      });
    } catch (error) {
      res.status(409).json({ error: error.message });
    }
  }

  // Login user
  async login(req, res) {
    try {
      const user = await userService.loginUser(req.body.email, req.body.password);
      const token = userService.generateToken(user.id, user.email);

      res.status(200).json({
        message: 'Login successful',
        token,
        user
      });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }

  // Get user profile
  async getUserProfile(req, res) {
    try {
      const user = await userService.getUserProfile(req.user.id);
      res.status(200).json({
        message: 'User profile fetched successfully',
        user
      });
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  // Update user profile
  async updateUserProfile(req, res) {
    try {
      const user = await userService.updateUserProfile(req.user.id, req.body);
      res.status(200).json({
        message: 'User profile updated successfully',
        user
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // Get all users
  async getAllUsers(req, res) {
    try {
      const users = await userService.getAllUsers();
      res.status(200).json({
        message: 'Users fetched successfully',
        count: users.length,
        users
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Get user by ID
  async getUserById(req, res) {
    try {
      const user = await userService.getUserById(req.params.userId);
      res.status(200).json({
        message: 'User fetched successfully',
        user
      });
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }
}

module.exports = new UserController();
