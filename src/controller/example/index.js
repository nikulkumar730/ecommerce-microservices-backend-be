const { createExample, getExample } = require("../../usecase/example");
const createSuccessResponse =
  require("eva-utilities").utilities.createSuccessResponse;
const createErrorResponse =
  require("eva-utilities").utilities.createErrorResponse;

const makeCreateExampleAction = require("./create-example-action");
const createExampleAction = makeCreateExampleAction({
  createExample,
  createSuccessResponse,
  createErrorResponse,
});

const makeGetExampleAction = require("./get-example-action");
const getExampleAction = makeGetExampleAction({
  getExample,
  createSuccessResponse,
  createErrorResponse,
});

module.exports = {
  createExampleAction,
  getExampleAction,
};
