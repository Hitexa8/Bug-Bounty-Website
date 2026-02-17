const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Bug Bounty Platform API',
      version: '1.0.0',
      description: 'API documentation for Bug Bounty Platform - Manage bugs, submissions, and rewards',
      contact: {
        name: 'API Support',
        email: 'support@bugbounty.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000/api',
        description: 'Development Server'
      },
      {
        url: 'https://api.bugbounty.com/api',
        description: 'Production Server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            role: { type: 'string', enum: ['user', 'admin'] },
            totalEarnings: { type: 'number' },
            bugsPosted: { type: 'integer' },
            bugsResolved: { type: 'integer' },
            isActive: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        Bug: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            title: { type: 'string' },
            description: { type: 'string' },
            category: { type: 'string' },
            severity: { type: 'string', enum: ['Low', 'Medium', 'High', 'Critical'] },
            status: { type: 'string', enum: ['Open', 'In Review', 'Closed'] },
            bountyAmount: { type: 'number' },
            creatorId: { type: 'string', format: 'uuid' },
            winnerId: { type: 'string', format: 'uuid' },
            isRewarded: { type: 'boolean' }
          }
        },
        Submission: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            description: { type: 'string' },
            status: { type: 'string', enum: ['Pending', 'Approved', 'Rejected'] },
            bugId: { type: 'string', format: 'uuid' },
            submitterId: { type: 'string', format: 'uuid' },
            proof: { type: 'object', description: 'JSON object with proof details' },
            feedback: { type: 'string' },
            rating: { type: 'integer', minimum: 1, maximum: 5 }
          }
        },
        Reward: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            amount: { type: 'number' },
            status: { type: 'string', enum: ['Pending', 'Processing', 'Completed', 'Failed'] },
            userId: { type: 'string', format: 'uuid' },
            bugId: { type: 'string', format: 'uuid' },
            paymentMethod: { type: 'string' },
            paymentId: { type: 'string' },
            notes: { type: 'string' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            errors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  path: { type: 'array', items: { type: 'string' } },
                  message: { type: 'string' }
                }
              }
            }
          }
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./src/modules/**/*.routes.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
