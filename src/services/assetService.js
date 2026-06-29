const { s3 } = require("../config/aws");
const { env } = require("../config/env");
const { ApiError } = require("../utils/apiError");

const createPresignedUploadUrl = async ({ fileName, fileType }) => {
  if (!env.s3BucketName) throw new ApiError(400, "S3_BUCKET_NAME is not configured");

  const key = `models/${Date.now()}-${fileName}`;
  const uploadUrl = await s3.getSignedUrlPromise("putObject", {
    Bucket: env.s3BucketName,
    Key: key,
    ContentType: fileType,
    Expires: 300
  });

  return {
    key,
    uploadUrl,
    publicUrl: `https://${env.s3BucketName}.s3.${env.awsRegion}.amazonaws.com/${key}`
  };
};

module.exports = { createPresignedUploadUrl };
