const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const aboutMeService = require('../services/aboutMeService');
const activityLogService = require('../services/activityLogService');

const getAboutMe = asyncHandler(async (req, res) => {
  const aboutMe = await aboutMeService.getAboutMe();
  return new ApiResponse(200, 'About Me fetched successfully', aboutMe).send(res);
});

const updateAboutMe = asyncHandler(async (req, res) => {
  const aboutMe = await aboutMeService.updateAboutMe(req.body);

  await activityLogService.logActivity({
    actor: req.admin._id,
    action: 'UPDATED_ABOUT_ME',
    targetModel: 'AboutMe',
    targetId: aboutMe._id,
    description: 'Updated About Me section',
  });

  return new ApiResponse(200, 'About Me updated successfully', aboutMe).send(res);
});

module.exports = { getAboutMe, updateAboutMe };
