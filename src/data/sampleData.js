const bcrypt = require("bcryptjs");

const users = [
  {
    id: "user-001",
    soldierId: "WS-001",
    name: "Captain Arjun",
    rank: "Captain",
    unit: "WarScape Alpha",
    role: "mission-commander",
    passwordHash: bcrypt.hashSync("password123", 10),
    readinessScore: 92,
    createdAt: new Date().toISOString()
  }
];

const missions = [
  {
    id: "mission-001",
    name: "Operation Iron Shield",
    objective: "Secure forward checkpoint and inspect enemy movement.",
    location: "Sector 7 Ridge",
    duration: "04:00",
    priority: "High",
    missionType: "Reconnaissance",
    status: "Active",
    riskScore: 68,
    successProbability: 82,
    createdBy: "WS-001",
    createdAt: new Date().toISOString()
  }
];

const training = [
  { id: "training-001", title: "Rifle Training", progress: 74, difficulty: "Medium", status: "In Progress", estimatedTime: "45 min" },
  { id: "training-002", title: "Tactical Movement", progress: 62, difficulty: "Hard", status: "In Progress", estimatedTime: "60 min" },
  { id: "training-003", title: "Urban Combat", progress: 35, difficulty: "Hard", status: "Pending", estimatedTime: "90 min" },
  { id: "training-004", title: "Drone Operations", progress: 88, difficulty: "Medium", status: "Almost Complete", estimatedTime: "40 min" }
];

const analytics = {
  missionSuccessRate: 86,
  threatDetectionAccuracy: 91,
  trainingPerformance: 78,
  soldierReadiness: 92,
  weeklyProgress: [
    { day: "Mon", score: 65 },
    { day: "Tue", score: 72 },
    { day: "Wed", score: 81 },
    { day: "Thu", score: 79 },
    { day: "Fri", score: 88 }
  ],
  missionCompletion: [
    { label: "Completed", value: 18 },
    { label: "Active", value: 4 },
    { label: "Pending", value: 7 }
  ]
};

const battlefield = {
  missionStatus: "Active",
  threatLevel: "Elevated",
  weather: "Clear, low wind",
  riskScore: 68,
  friendlyUnits: [
    { id: "f-1", name: "Alpha Squad", type: "infantry", position: { x: -2, y: 0, z: 1 } },
    { id: "f-2", name: "Recon Drone", type: "drone", position: { x: 1, y: 1.4, z: -1 } }
  ],
  enemyUnits: [
    { id: "e-1", name: "Hostile Patrol", type: "infantry", position: { x: 2, y: 0, z: 2 } }
  ],
  objectives: [
    { id: "o-1", name: "Secure Checkpoint", position: { x: 0, y: 0, z: 0 } }
  ],
  routes: [
    { id: "r-1", label: "Primary Route", points: [[-2, 0, 1], [-1, 0, 0], [0, 0, 0]] }
  ],
  threatZones: [
    { id: "tz-1", label: "Enemy Sensor Range", center: { x: 2, y: 0, z: 2 }, radius: 1.5 }
  ]
};

module.exports = { users, missions, training, analytics, battlefield };
