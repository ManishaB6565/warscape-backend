const { asyncHandler } = require("../utils/asyncHandler");
const { ApiError } = require("../utils/apiError");
const assetService = require("../services/assetService");

const presignUpload = asyncHandler(async (req, res) => {
  const { fileName, fileType } = req.query;

  if (!fileName || !fileType) {
    throw new ApiError(400, "fileName and fileType query params are required");
  }

  const data = await assetService.createPresignedUploadUrl({ fileName, fileType });
  res.json({ success: true, data });
});

module.exports = { presignUpload };
