const { asyncHandler } = require("../utils/asyncHandler");
const { ApiError } = require("../utils/apiError");
const missionService = require("../services/missionService");

const listMissions = asyncHandler(async (req, res) => {
  const missions = await missionService.listMissions();
  res.json({ success: true, data: missions });
});

const createMission = asyncHandler(async (req, res) => {
  const { name, objective, location, duration } = req.body;

  if (!name || !objective || !location || !duration) {
    throw new ApiError(400, "name, objective, location and duration are required");
  }

  const mission = await missionService.createMission(req.body, req.user.soldierId);
  res.status(201).json({ success: true, data: mission });
});

module.exports = { listMissions, createMission };
