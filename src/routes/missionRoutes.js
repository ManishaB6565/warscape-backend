const router = require("express").Router();
const missionController = require("../controllers/missionController");
const { requireAuth } = require("../middleware/auth");

router.get("/", requireAuth, missionController.listMissions);
router.post("/", requireAuth, missionController.createMission);

module.exports = router;
