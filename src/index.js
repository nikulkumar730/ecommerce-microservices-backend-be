require("dotenv").config();
const { app, logger } = require("./app");
const config = require("./config");
const http = require("http");
const { connectToMongoDb } = require("./config/mongodb-connection");

const server = http.createServer(app);

connectToMongoDb()
  .then(() => {
    server.listen(config.service.port, config.service.host, () => {
      logger.info(
        `Server started at ${config.service.host}:${config.service.port}`
      );
    });
  })
  .catch((error) => {
    logger.error("Failed to start server:", error);
    process.exit(1);
  });
