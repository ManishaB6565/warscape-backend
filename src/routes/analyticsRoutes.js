const router = require("express").Router();
const analyticsController = require("../controllers/analyticsController");
const { requireAuth } = require("../middleware/auth");

router.get("/summary", requireAuth, analyticsController.getSummary);

module.exports = router;
