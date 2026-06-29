const router = require("express").Router();
const assetController = require("../controllers/assetController");
const { requireAuth } = require("../middleware/auth");

router.get("/presign-upload", requireAuth, assetController.presignUpload);

module.exports = router;
