module.exports = function ({
  createExample,
  createSuccessResponse,
  createErrorResponse,
}) {
  return async function createExampleAction(req, res) {
    const logger = req.log;
    try {
      const data = req.body;
      const user = req.user;

      logger.info("Create example action called");

      const result = await createExample({
        data,
        user,
        logger,
      });

      createSuccessResponse({
        res,
        data: result,
        message: "Example created successfully",
      });
    } catch (error) {
      logger.error("Error in createExampleAction:", error);
      createErrorResponse(error, res);
    }
  };
};
