const router = require("express").Router();
const dashboardController = require("../controllers/dashboardController");
const { requireAuth } = require("../middleware/auth");

router.get("/overview", requireAuth, dashboardController.getOverview);

module.exports = router;
