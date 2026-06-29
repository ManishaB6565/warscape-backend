const { v4: uuid } = require("uuid");
const { dynamoDb } = require("../config/aws");
const { env } = require("../config/env");
const sampleData = require("../data/sampleData");

const useMemoryStore = () => !process.env.AWS_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID === "your-access-key";

const publicUser = (user) => {
  if (!user) return null;
  const { passwordHash, ...safeUser } = user;
  return safeUser;
};

const findBySoldierId = async (soldierId) => {
  if (useMemoryStore()) {
    return sampleData.users.find((user) => user.soldierId === soldierId) || null;
  }

  const result = await dynamoDb.get({ TableName: env.tables.users, Key: { soldierId } }).promise();
  return result.Item || null;
};

const createUser = async ({ soldierId, name, rank, unit, passwordHash }) => {
  const user = {
    id: uuid(),
    soldierId,
    name,
    rank: rank || "Soldier",
    unit: unit || "WarScape Unit",
    role: "soldier",
    passwordHash,
    readinessScore: 50,
    createdAt: new Date().toISOString()
  };

  if (useMemoryStore()) {
    sampleData.users.push(user);
    return user;
  }

  await dynamoDb
    .put({
      TableName: env.tables.users,
      Item: user,
      ConditionExpression: "attribute_not_exists(soldierId)"
    })
    .promise();

  return user;
};

module.exports = { publicUser, findBySoldierId, createUser };
