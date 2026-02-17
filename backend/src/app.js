const express = require('express');
const cors = require('cors');
const compression = require('compression');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

// Import database
const sequelize = require('./config/db');
const { defineAssociations } = require('./config/models');

// Import middlewares
const { errorHandler, notFoundHandler } = require('./middlewares/error.middleware');

// Import swagger
const swaggerSpec = require('./config/swagger');

// Import routes
const userRoutes = require('./modules/users/user.routes');
const bugRoutes = require('./modules/bugs/bug.routes');
const submissionRoutes = require('./modules/submissions/submission.routes');
const rewardRoutes = require('./modules/rewards/reward.routes');

// Initialize Express app
const app = express();

// Define model associations
defineAssociations();

// Middleware
app.use(compression());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger UI setup
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  swaggerOptions: {
    persistAuthorization: true,
    displayOperationId: true,
    defaultModelsExpandDepth: 1
  }
}));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    message: 'Bug Bounty Platform Backend is running',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/bugs', bugRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/rewards', rewardRoutes);

// 404 handler
app.use(notFoundHandler);

app.use(errorHandler);

const initializeApp = async () => {
  try {
    await sequelize.sync({ alter: false });
    console.log('All models synchronized successfully');
  } catch (error) {
    console.error('Failed to synchronize database:', error);
    process.exit(1);
  }
};

module.exports = { app, initializeApp };
