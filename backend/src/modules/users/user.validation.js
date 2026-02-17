const { z } = require('zod');

const userValidationSchema = {
  register: z.object({
    name: z.string()
      .min(2, 'Name must be at least 2 characters')
      .max(100, 'Name must not exceed 100 characters'),
    email: z.string()
      .email('Email must be valid'),
    password: z.string()
      .min(6, 'Password must be at least 6 characters')
      .max(255, 'Password must not exceed 255 characters'),
    confirmPassword: z.string()
  }).refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
  }),

  login: z.object({
    email: z.string()
      .email('Email must be valid'),
    password: z.string()
      .min(1, 'Password is required')
  }),

  updateProfile: z.object({
    name: z.string()
      .min(2, 'Name must be at least 2 characters')
      .max(100, 'Name must not exceed 100 characters')
      .optional(),
    email: z.string()
      .email('Email must be valid')
      .optional()
  }).strict()
};

module.exports = userValidationSchema;
