const config = require("./config");
const app = require("express")();
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { randomUUID } = require("node:crypto");
const pino = require("pino");
const loggerMiddleware = require("pino-http");
const router = require("./routes");
const logger = pino();
const bodyParser = require("body-parser");

// Security middleware
app.use(helmet());

// Cookie parser
app.use(cookieParser(config.cookie.secret));

// CORS configuration
app.use(cors(config.cors));

// Request logging with unique request ID
app.use(
  loggerMiddleware({
    logger,
    genReqId: function (req, res) {
      const existingID = req.id ?? req.headers["x-request-id"];
      if (existingID) return existingID;
      const id = randomUUID();
      res.setHeader("X-Request-Id", id);
      return id;
    },
    useLevel: "info",
  })
);

// Body parsing
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Mount routes
app.use(`/${config.service.endpoint}`, router);

module.exports = {
  logger,
  app,
};
