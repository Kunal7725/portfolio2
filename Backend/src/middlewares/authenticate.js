const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { verifyAccessToken } = require('../utils/tokenUtils');
const Admin = require('../models/Admin');

// verifies the access token sent in the Authorization header and attaches
// the admin document to req.admin for downstream handlers
const authenticate = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new ApiError(401, 'Authentication token missing');
  }

  const token = authHeader.split(' ')[1];

  let decoded;
  try {
    decoded = verifyAccessToken(token);
  } catch (err) {
    throw new ApiError(401, 'Invalid or expired access token');
  }

  const admin = await Admin.findById(decoded.id);

  if (!admin) {
    throw new ApiError(401, 'Admin account no longer exists');
  }

  if (!admin.isActive) {
    throw new ApiError(403, 'This account has been deactivated');
  }

  req.admin = admin;
  next();
});

module.exports = authenticate;
