// Validation middleware with Zod
const validate = (schema) => {
  return async (req, res, next) => {
    try {
      // Try to validate the body
      const validatedData = await schema.parseAsync(req.body);
      req.body = validatedData;
      next();
    } catch (error) {
      // Return validation error
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      return res.status(400).json({
        error: errorMessage,
        details: error.errors || []
      });
    }
  };
};

module.exports = { validate };
