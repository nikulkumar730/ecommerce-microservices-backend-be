module.exports = function ({ exampleDb, UnknownError }) {
  return getExample;

  async function getExample({ id, logger }) {
    try {
      logger.info(`Getting example with id: ${id}`);
      const result = await exampleDb.findById({ id, logger });
      return result;
    } catch (error) {
      logger.error("Error in getExample:", error);
      throw error;
    }
  }
};
