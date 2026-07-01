const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const profileService = require('../services/profileService');
const activityLogService = require('../services/activityLogService');

const getProfile = asyncHandler(async (req, res) => {
  const profile = await profileService.getProfile();
  return new ApiResponse(200, 'Profile fetched successfully', profile).send(res);
});

const updateProfile = asyncHandler(async (req, res) => {
  const profile = await profileService.updateProfile(req.body);

  await activityLogService.logActivity({
    actor: req.admin._id,
    action: 'UPDATED_PROFILE',
    targetModel: 'Profile',
    targetId: profile._id,
    description: 'Updated profile information',
  });

  return new ApiResponse(200, 'Profile updated successfully', profile).send(res);
});

module.exports = { getProfile, updateProfile };
