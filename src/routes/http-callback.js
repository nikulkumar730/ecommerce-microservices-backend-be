const createErrorResponse =
  require("eva-utilities").utilities.createErrorResponse;
const { UnAuthenticatedError } = require("eva-utilities").utilities.errors;
const config = require("../config");

module.exports = function ({ authenticate = false, permission = {} }) {
  return async (req, res, next) => {
    const logger = req.log;
    try {
      if (authenticate) {
        // Get session from cookie or header
        const sessionId =
          req.cookies.session_id ?? req.headers[config.header.sessionId];

        if (!sessionId) {
          throw new UnAuthenticatedError("No session provided");
        }

        // Authenticate user (implement your authentication logic)
        // const user = await authenticateUser({ sessionId, permission, logger });
        // For now, mock user
        const user = { id: 1, email: "user@example.com" };

        if (user) {
          if (user.password) delete user.password;
          req.user = user;
        }

        logger.info(`Authenticated user: ${user.email}`);
      }
      next();
    } catch (err) {
      logger.error("Error while authenticating user:", err);
      createErrorResponse(err, res);
    }
  };
};
