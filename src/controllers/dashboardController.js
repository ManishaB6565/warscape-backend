const sampleData = require("../data/sampleData");
const missionService = require("../services/missionService");
const { asyncHandler } = require("../utils/asyncHandler");

const getOverview = asyncHandler(async (req, res) => {
  const missions = await missionService.listMissions();

  res.json({
    success: true,
    data: {
      cards: {
        activeMissions: missions.filter((mission) => mission.status === "Active").length,
        threatAlerts: sampleData.battlefield.threatZones.length,
        trainingProgress: 78,
        readinessScore: req.user.readinessScore || 92
      },
      recentActivities: [
        "Mission route updated for Sector 7 Ridge",
        "Recon Drone completed scan",
        "Training score improved by 6%",
        "New threat zone marked on battlefield"
      ],
      terrainIntelligence: {
        visibility: "High",
        terrain: "Mountain ridge with river crossing",
        mobility: "Medium"
      },
      weather: {
        condition: "Clear",
        wind: "Low",
        temperature: "29C"
      },
      missionStatus: missions
    }
  });
});

module.exports = { getOverview };
