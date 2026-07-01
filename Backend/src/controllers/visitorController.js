const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const visitorService = require('../services/visitorService');

const recordVisit = asyncHandler(async (req, res) => {
  await visitorService.recordVisit({
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
    page: req.body.page || '/',
  });

  return new ApiResponse(201, 'Visit recorded').send(res);
});

module.exports = { recordVisit };
