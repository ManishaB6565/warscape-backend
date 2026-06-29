require("dotenv").config();

const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || "development",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",
  jwtSecret: process.env.JWT_SECRET || "dev-secret-change-before-production",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  awsRegion: process.env.AWS_REGION || "ap-south-1",
  s3BucketName: process.env.S3_BUCKET_NAME || "",
  tables: {
    users: process.env.DYNAMODB_USERS_TABLE || "WarScapeUsers",
    missions: process.env.DYNAMODB_MISSIONS_TABLE || "WarScapeMissions",
    training: process.env.DYNAMODB_TRAINING_TABLE || "WarScapeTraining",
    analytics: process.env.DYNAMODB_ANALYTICS_TABLE || "WarScapeAnalytics",
    arAssets: process.env.DYNAMODB_AR_ASSETS_TABLE || "WarScapeARAssets"
  }
};

module.exports = { env };
