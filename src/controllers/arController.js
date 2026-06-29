const sampleData = require("../data/sampleData");
const { asyncHandler } = require("../utils/asyncHandler");

const getBattlefield = asyncHandler(async (req, res) => {
  res.json({ success: true, data: sampleData.battlefield });
});

module.exports = { getBattlefield };
