const ApiError = require('../utils/ApiError');

// usage: authorize(ROLES.SUPER_ADMIN) or authorize(ROLES.SUPER_ADMIN, ROLES.ADMIN)
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.admin) {
      return next(new ApiError(401, 'Not authenticated'));
    }

    if (!allowedRoles.includes(req.admin.role)) {
      return next(new ApiError(403, 'You do not have permission to perform this action'));
    }

    next();
  };
};

module.exports = authorize;
