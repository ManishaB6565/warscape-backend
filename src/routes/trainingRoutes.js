const router = require("express").Router();
const trainingController = require("../controllers/trainingController");
const { requireAuth } = require("../middleware/auth");

router.get("/", requireAuth, trainingController.listTraining);
router.patch("/:id/progress", requireAuth, trainingController.updateProgress);

module.exports = router;
