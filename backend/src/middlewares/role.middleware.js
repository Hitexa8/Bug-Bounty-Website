const User = require('../modules/users/user.model');

// Check user role
const roleMiddleware = (requiredRoles = []) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      const user = await User.findByPk(req.user.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (!requiredRoles.includes(user.role)) {
        return res.status(403).json({ error: 'Access denied. Insufficient permissions' });
      }

      next();
    } catch (error) {
      res.status(500).json({ error: 'Role verification failed' });
    }
  };
};

module.exports = { roleMiddleware };
