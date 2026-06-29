const AWS = require("aws-sdk");
const { env } = require("./env");

AWS.config.update({ region: env.awsRegion });

const dynamoDb = new AWS.DynamoDB.DocumentClient();
const s3 = new AWS.S3({ signatureVersion: "v4" });

module.exports = { AWS, dynamoDb, s3 };
