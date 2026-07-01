const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const authService = require('../services/authService');
const Admin = require('../models/Admin');
const ROLES = require('../constants/roles');

const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  // bootstrap rule: the very first admin account becomes SUPER_ADMIN automatically.
  // after that, only an existing super admin can create more admins.
  const adminCount = await Admin.countDocuments();

  let assignedRole = ROLES.ADMIN;

  if (adminCount === 0) {
    assignedRole = ROLES.SUPER_ADMIN;
  } else {
    if (!req.admin || req.admin.role !== ROLES.SUPER_ADMIN) {
      throw new ApiError(403, 'Only a super admin can register new admins');
    }
    assignedRole = role || ROLES.ADMIN;
  }

  const admin = await authService.registerAdmin({ name, email, password, role: assignedRole });

  return new ApiResponse(201, 'Admin registered successfully', admin).send(res);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const { admin, accessToken, refreshToken } = await authService.loginAdmin({ email, password });

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return new ApiResponse(200, 'Login successful', { admin, accessToken, refreshToken }).send(res);
});

const refreshToken = asyncHandler(async (req, res) => {
  const incomingToken = req.body.refreshToken || req.cookies?.refreshToken;

  if (!incomingToken) {
    throw new ApiError(401, 'Refresh token not provided');
  }

  const tokens = await authService.refreshAccessToken(incomingToken);

  res.cookie('refreshToken', tokens.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return new ApiResponse(200, 'Token refreshed successfully', tokens).send(res);
});

const logout = asyncHandler(async (req, res) => {
  await authService.logoutAdmin(req.admin._id);
  res.clearCookie('refreshToken');

  return new ApiResponse(200, 'Logged out successfully').send(res);
});

const getCurrentAdmin = asyncHandler(async (req, res) => {
  return new ApiResponse(200, 'Current admin fetched', req.admin.toSafeObject()).send(res);
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  await authService.changePassword(req.admin._id, currentPassword, newPassword);

  return new ApiResponse(200, 'Password changed successfully').send(res);
});

module.exports = {
  register,
  login,
  refreshToken,
  logout,
  getCurrentAdmin,
  changePassword,
};
