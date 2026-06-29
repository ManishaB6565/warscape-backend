const { ApiError } = require("../utils/apiError");
const { verifyToken } = require("../utils/jwt");
const userService = require("../services/userService");

const requireAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) throw new ApiError(401, "Authorization token is required");

    const decoded = verifyToken(token);
    const user = await userService.findBySoldierId(decoded.soldierId);

    if (!user) throw new ApiError(401, "Invalid or expired token");

    req.user = user;
    next();
  } catch (error) {
    next(error.statusCode ? error : new ApiError(401, "Invalid or expired token"));
  }
};

module.exports = { requireAuth };
