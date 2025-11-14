const { MongoClient } = require("mongodb");
const config = require("./index");

let client;
const databases = {};

async function connectToMongoDb() {
  try {
    client = new MongoClient(config.mongo.url);
    await client.connect();

    // Test the connection
    await client.db().admin().ping();

    console.log("✅ MongoDB connection established successfully");
    console.log(`📦 Connected to database cluster`);

    return client;
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    throw error;
  }
}

function getDb(dbName) {
  if (!client) {
    throw new Error(
      "MongoDB client not initialized. Call connectToMongoDb first."
    );
  }
  if (!databases[dbName]) {
    databases[dbName] = client.db(dbName);
  }
  return databases[dbName];
}

module.exports = {
  connectToMongoDb,
  getDb,
};
