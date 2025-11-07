// src/index.js
const express = require("express");
const { ServerConfig, Logger } = require("./config");
const port = ServerConfig.port;

const apiRoutes = require("./routes");

const app = express();

app.use("/api", apiRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
  Logger.info("Successfully started teh server", {});
});
