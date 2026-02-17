const { z } = require('zod');

const bugValidationSchema = {
  createBug: z.object({
    title: z.string()
      .min(3, 'Title must be at least 3 characters')
      .max(200, 'Title must not exceed 200 characters'),
    description: z.string()
      .min(10, 'Description must be at least 10 characters'),
    bountyAmount: z.number()
      .positive('Bounty amount must be greater than 0'),
    category: z.string().optional(),
    severity: z.enum(['Low', 'Medium', 'High', 'Critical']).default('Medium')
  }),

  updateBug: z.object({
    title: z.string()
      .min(3, 'Title must be at least 3 characters')
      .max(200, 'Title must not exceed 200 characters')
      .optional(),
    description: z.string()
      .min(10, 'Description must be at least 10 characters')
      .optional(),
    bountyAmount: z.number()
      .positive('Bounty amount must be greater than 0')
      .optional(),
    severity: z.enum(['Low', 'Medium', 'High', 'Critical']).optional(),
    category: z.string().optional()
  }).strict()
};

module.exports = bugValidationSchema;
