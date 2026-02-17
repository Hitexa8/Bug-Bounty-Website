const { z } = require('zod');

const rewardValidationSchema = {
  updateRewardStatus: z.object({
    status: z.enum(['Pending', 'Processing', 'Completed', 'Failed']),
    paymentMethod: z.string().optional(),
    paymentId: z.string().optional(),
    notes: z.string().optional()
  }).strict()
};

module.exports = rewardValidationSchema;
