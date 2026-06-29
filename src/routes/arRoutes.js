const router = require("express").Router();
const arController = require("../controllers/arController");
const { requireAuth } = require("../middleware/auth");

router.get("/battlefield", requireAuth, arController.getBattlefield);

module.exports = router;
