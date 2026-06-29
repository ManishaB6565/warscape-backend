const router = require("express").Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "WarScape API",
    modules: ["auth", "dashboard", "missions", "training", "analytics", "ar", "assets"]
  });
});

router.use("/auth", require("./authRoutes"));
router.use("/dashboard", require("./dashboardRoutes"));
router.use("/missions", require("./missionRoutes"));
router.use("/training", require("./trainingRoutes"));
router.use("/analytics", require("./analyticsRoutes"));
router.use("/ar", require("./arRoutes"));
router.use("/assets", require("./assetRoutes"));

module.exports = router;
