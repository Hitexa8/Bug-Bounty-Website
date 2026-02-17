const { z } = require('zod');

const submissionValidationSchema = {
  createSubmission: z.object({
    bugId: z.string()
      .uuid('Invalid Bug ID format'),
    description: z.string()
      .min(10, 'Description must be at least 10 characters'),
    proof: z.array(z.string()).optional()
  }),

  updateSubmission: z.object({
    description: z.string()
      .min(10, 'Description must be at least 10 characters')
      .optional(),
    proof: z.array(z.string()).optional()
  }).strict(),

  approveSubmission: z.object({
    feedback: z.string().optional(),
    rating: z.number().min(1).max(5).optional()
  }).strict(),

  rejectSubmission: z.object({
    feedback: z.string().optional()
  }).strict()
};

module.exports = submissionValidationSchema;
