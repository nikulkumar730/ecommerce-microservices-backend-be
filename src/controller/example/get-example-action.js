module.exports = function ({
  getExample,
  createSuccessResponse,
  createErrorResponse,
}) {
  return async function getExampleAction(req, res) {
    const logger = req.log;
    try {
      const { id } = req.params;

      logger.info("Get example action called");

      const result = await getExample({
        id,
        logger,
      });

      createSuccessResponse({
        res,
        data: result,
        message: "Example retrieved successfully",
      });
    } catch (error) {
      logger.error("Error in getExampleAction:", error);
      createErrorResponse(error, res);
    }
  };
};
