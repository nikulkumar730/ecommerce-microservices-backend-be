const { exampleDb } = require("../../data-access");
const { UnknownError } = require("eva-utilities").utilities.errors;
const Joi = require("joi");

const makeCreateExample = require("./create-example");
const createExample = makeCreateExample({ exampleDb, UnknownError, Joi });

const makeGetExample = require("./get-example");
const getExample = makeGetExample({ exampleDb, UnknownError });

module.exports = {
  createExample,
  getExample,
};
