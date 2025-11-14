module.exports = function ({ exampleDb, UnknownError, Joi }) {
  return createExample;

  async function createExample({ data, logger }) {
    try {
      // Validate input
      const validationSchema = Joi.object({
        name: Joi.string().required(),
        email: Joi.string().email().required(),
      });

      const { error } = validationSchema.validate(data);
      if (error) {
        logger.error(`Validation error: ${error.details[0].message}`);
        throw new Error(`Validation error: ${error.details[0].message}`);
      }

      // Business logic
      logger.info(`Creating example with name: ${data.name}`);

      // Call data access layer
      const result = await exampleDb.create({ data, logger });
      return result;
    } catch (error) {
      logger.error("Error in createExample:", error);
      if (error instanceof UnknownError) throw error;
      throw new UnknownError("Error creating example");
    }
  }
};
