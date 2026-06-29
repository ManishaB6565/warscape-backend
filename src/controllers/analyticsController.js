const sampleData = require("../data/sampleData");
const { asyncHandler } = require("../utils/asyncHandler");

const getSummary = asyncHandler(async (req, res) => {
  res.json({ success: true, data: sampleData.analytics });
});

module.exports = { getSummary };
