const { asyncHandler } = require("../utils/asyncHandler");
const { ApiError } = require("../utils/apiError");
const trainingService = require("../services/trainingService");

const listTraining = asyncHandler(async (req, res) => {
  const training = await trainingService.listTraining();
  res.json({ success: true, data: training });
});

const updateProgress = asyncHandler(async (req, res) => {
  const updated = await trainingService.updateProgress(req.params.id, req.body.progress);
  if (!updated) throw new ApiError(404, "Training module not found");
  res.json({ success: true, data: updated });
});

module.exports = { listTraining, updateProgress };
