const router = require("express").Router();
const createRoutes = require("./create-routes");

createRoutes({ router });

module.exports = router;
