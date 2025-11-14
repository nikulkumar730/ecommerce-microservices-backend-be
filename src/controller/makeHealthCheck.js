module.exports = function ({ createSuccessResponse }) {
  return async function healthCheck(req, res) {
    const logger = req.log;
    logger.info("Health check called");

    createSuccessResponse({
      res,
      data: {
        status: "OK",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || "development",
      },
      message: "Service is healthy",
    });
  };
};
