const asyncHandler = require('../utils/asyncHandler');
const { verifyAccessToken } = require('../utils/tokenUtils');
const Admin = require('../models/Admin');

// used only on the register route — if a valid token is present we attach the
// admin (so the controller can check super admin permissions), but we don't
// throw if it's missing, since the first-ever admin has no token to send
const attachAdminIfPresent = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];

    try {
      const decoded = verifyAccessToken(token);
      const admin = await Admin.findById(decoded.id);
      if (admin) {
        req.admin = admin;
      }
    } catch (err) {
      // invalid/expired token on this route just means treat the request as unauthenticated
    }
  }

  next();
});

module.exports = attachAdminIfPresent;
