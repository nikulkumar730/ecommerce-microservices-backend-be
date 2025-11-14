const config = require("../config");
const PostgresDb = require("../utils/lib/postgres");
const {
  buildQueryFromFilters,
  buildMultiSort,
} = require("eva-utilities/utils/filter-builder-v2");
const { UnknownError, NotFoundError } =
  require("eva-utilities").utilities.errors;
const { getDb } = require("../config/mongodb-connection");

// Initialize database connections
const postgresDb = new PostgresDb({
  ...config.postgres,
  database: config.postgres.database,
});

// MongoDB will be initialized after connection
let mongoDb = null;
function getMongoDb() {
  if (!mongoDb) {
    mongoDb = getDb("myapp");
  }
  return mongoDb;
}

// Import and initialize data access modules
const makeExampleDb = require("./example-db");
const exampleDb = makeExampleDb({
  cockroachDb: postgresDb,
  UnknownError,
  NotFoundError,
  buildQueryFromFilters,
  buildMultiSort,
});

module.exports = {
  exampleDb,
  postgresDbDirect: postgresDb,
  getMongoDb,
};
