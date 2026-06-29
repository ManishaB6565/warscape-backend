const { v4: uuid } = require("uuid");
const { dynamoDb } = require("../config/aws");
const { env } = require("../config/env");
const sampleData = require("../data/sampleData");

const useMemoryStore = () => !process.env.AWS_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID === "your-access-key";

const listMissions = async () => {
  if (useMemoryStore()) return sampleData.missions;
  const result = await dynamoDb.scan({ TableName: env.tables.missions }).promise();
  return result.Items || [];
};

const createMission = async (payload, soldierId) => {
  const mission = {
    id: uuid(),
    name: payload.name,
    objective: payload.objective,
    location: payload.location,
    duration: payload.duration,
    priority: payload.priority || "Medium",
    missionType: payload.missionType || "Reconnaissance",
    status: "Planned",
    riskScore: payload.riskScore || 50,
    successProbability: payload.successProbability || 75,
    createdBy: soldierId,
    createdAt: new Date().toISOString()
  };

  if (useMemoryStore()) {
    sampleData.missions.unshift(mission);
    return mission;
  }

  await dynamoDb.put({ TableName: env.tables.missions, Item: mission }).promise();
  return mission;
};

module.exports = { listMissions, createMission };
