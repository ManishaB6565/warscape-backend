const express = require("express");
const cors = require("cors");
const routes = require("./routes");
const { env } = require("./config/env");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");

const app = express();

app.use(
  cors({
    origin: env.frontendUrl,
    credentials: true
  })
);
app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => {
  res.json({ name: "WarScape Backend", status: "online", api: "/api" });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "warscape-backend",
    timestamp: new Date().toISOString()
  });
});

app.use("/api", routes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
