const { Sequelize } = require('sequelize');
require('dotenv').config();

// Database configuration
let sequelize;

if (process.env.DATABASE_URL) {
  // Use DATABASE_URL for Supabase or other managed PostgreSQL services
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    }
  });
} else {
  // Fallback to individual environment variables for localhost
  sequelize = new Sequelize(
    process.env.DB_NAME || 'bug_bounty_db',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASSWORD || 'password',
    {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      dialect: 'postgres',
      logging: process.env.NODE_ENV === 'development' ? console.log : false,
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
      }
    }
  );
}

// Test the connection
sequelize.authenticate().then(() => {
  console.log('Database connection established successfully');
}).catch(err => {
  console.error('Unable to connect to the database:', err);
});

module.exports = sequelize;
