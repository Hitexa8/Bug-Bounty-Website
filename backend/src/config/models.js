// Initialize all model relationships
const User = require('../modules/users/user.model');
const Bug = require('../modules/bugs/bug.model');
const Submission = require('../modules/submissions/submission.model');
const Reward = require('../modules/rewards/reward.model');

// Define associations
const defineAssociations = () => {
  // User and Bugs
  User.hasMany(Bug, { 
    foreignKey: 'creatorId', 
    as: 'postedBugs' 
  });
  Bug.belongsTo(User, { 
    foreignKey: 'creatorId', 
    as: 'creator' 
  });

  // User and Submissions
  User.hasMany(Submission, { 
    foreignKey: 'submitterId', 
    as: 'submissions' 
  });
  Submission.belongsTo(User, { 
    foreignKey: 'submitterId', 
    as: 'submitter' 
  });

  // Bug and Submissions
  Bug.hasMany(Submission, { 
    foreignKey: 'bugId', 
    as: 'submissions' 
  });
  Submission.belongsTo(Bug, { 
    foreignKey: 'bugId', 
    as: 'bug' 
  });

  // User and Won Bugs (Winner)
  Bug.belongsTo(User, { 
    foreignKey: 'winnerId', 
    as: 'winner',
    allowNull: true 
  });
  User.hasMany(Bug, { 
    foreignKey: 'winnerId', 
    as: 'wonBugs' 
  });

  // Reward and User
  Reward.belongsTo(User, { 
    foreignKey: 'userId', 
    as: 'user' 
  });
  User.hasMany(Reward, { 
    foreignKey: 'userId', 
    as: 'rewards' 
  });

  // Reward and Bug
  Reward.belongsTo(Bug, { 
    foreignKey: 'bugId', 
    as: 'bug' 
  });
  Bug.hasMany(Reward, { 
    foreignKey: 'bugId', 
    as: 'rewards' 
  });
};

module.exports = {
  User,
  Bug,
  Submission,
  Reward,
  defineAssociations
};
