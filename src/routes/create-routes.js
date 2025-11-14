const { healthCheck, exampleActions } = require("../controller");
const httpCallback = require("./http-callback");
const { upload } = require("./upload-middleware");

module.exports = function ({ router }) {
  // Health check
  router.get(`/health-check`, healthCheck);

  // Example routes
  router.post(
    "/examples",
    httpCallback({ authenticate: true }),
    exampleActions.createExampleAction
  );

  router.get(
    "/examples/:id",
    httpCallback({ authenticate: true }),
    exampleActions.getExampleAction
  );

  // Add more routes here
};
