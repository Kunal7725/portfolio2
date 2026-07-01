const Admin = require('../models/Admin');
const ApiError = require('../utils/ApiError');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../utils/tokenUtils');
const ROLES = require('../constants/roles');

const registerAdmin = async ({ name, email, password, role }) => {
  const existingAdmin = await Admin.findOne({ email });

  if (existingAdmin) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  // only a super admin should be able to create another super admin, but for the
  // very first account (bootstrap case) we let it through — handled in controller
  const admin = await Admin.create({
    name,
    email,
    password,
    role: role || ROLES.ADMIN,
  });

  return admin.toSafeObject();
};

const loginAdmin = async ({ email, password }) => {
  const admin = await Admin.findOne({ email }).select('+password +refreshToken');

  if (!admin) {
    throw new ApiError(401, 'Invalid email or password');
  }

  if (!admin.isActive) {
    throw new ApiError(403, 'This account has been deactivated');
  }

  const isPasswordValid = await admin.comparePassword(password);

  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const tokenPayload = { id: admin._id, role: admin.role };
  const accessToken = generateAccessToken(tokenPayload);
  const refreshToken = generateRefreshToken(tokenPayload);

  admin.refreshToken = refreshToken;
  admin.lastLoginAt = new Date();
  await admin.save();

  return {
    admin: admin.toSafeObject(),
    accessToken,
    refreshToken,
  };
};

const refreshAccessToken = async (incomingRefreshToken) => {
  let decoded;

  try {
    decoded = verifyRefreshToken(incomingRefreshToken);
  } catch (err) {
    throw new ApiError(401, 'Invalid or expired refresh token');
  }

  const admin = await Admin.findById(decoded.id).select('+refreshToken');

  if (!admin || admin.refreshToken !== incomingRefreshToken) {
    throw new ApiError(401, 'Refresh token is invalid or has been revoked');
  }

  const tokenPayload = { id: admin._id, role: admin.role };
  const newAccessToken = generateAccessToken(tokenPayload);
  const newRefreshToken = generateRefreshToken(tokenPayload);

  admin.refreshToken = newRefreshToken;
  await admin.save();

  return { accessToken: newAccessToken, refreshToken: newRefreshToken };
};

const logoutAdmin = async (adminId) => {
  await Admin.findByIdAndUpdate(adminId, { refreshToken: null });
};

const changePassword = async (adminId, currentPassword, newPassword) => {
  const admin = await Admin.findById(adminId).select('+password');

  if (!admin) {
    throw new ApiError(404, 'Admin not found');
  }

  const isMatch = await admin.comparePassword(currentPassword);

  if (!isMatch) {
    throw new ApiError(401, 'Current password is incorrect');
  }

  admin.password = newPassword;
  await admin.save();
};

module.exports = {
  registerAdmin,
  loginAdmin,
  refreshAccessToken,
  logoutAdmin,
  changePassword,
};
