const bcrypt = require("bcryptjs");
const { asyncHandler } = require("../utils/asyncHandler");
const { ApiError } = require("../utils/apiError");
const { signToken } = require("../utils/jwt");
const userService = require("../services/userService");

const register = asyncHandler(async (req, res) => {
  const { soldierId, name, rank, unit, password } = req.body;

  if (!soldierId || !name || !password) {
    throw new ApiError(400, "soldierId, name and password are required");
  }

  const existingUser = await userService.findBySoldierId(soldierId);
  if (existingUser) throw new ApiError(409, "Soldier ID already exists");

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await userService.createUser({ soldierId, name, rank, unit, passwordHash });
  const token = signToken({ soldierId: user.soldierId, role: user.role });

  res.status(201).json({ success: true, token, user: userService.publicUser(user) });
});

const login = asyncHandler(async (req, res) => {
  const { soldierId, password } = req.body;

  if (!soldierId || !password) throw new ApiError(400, "soldierId and password are required");

  const user = await userService.findBySoldierId(soldierId);
  const isMatch = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!user || !isMatch) throw new ApiError(401, "Invalid Soldier ID or password");

  const token = signToken({ soldierId: user.soldierId, role: user.role });
  res.json({ success: true, token, user: userService.publicUser(user) });
});

const me = asyncHandler(async (req, res) => {
  res.json({ success: true, user: userService.publicUser(req.user) });
});

module.exports = { register, login, me };
