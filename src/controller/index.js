const createSuccessResponse =
  require("eva-utilities").utilities.createSuccessResponse;

const makeHealthCheck = require("./makeHealthCheck");
const healthCheck = makeHealthCheck({ createSuccessResponse });

module.exports = {
  healthCheck,
  exampleActions: require("./example"),
  // Add more controllers here
};
