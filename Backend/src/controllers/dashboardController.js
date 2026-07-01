const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const dashboardService = require('../services/dashboardService');

const getStats = asyncHandler(async (req, res) => {
  const stats = await dashboardService.getStats();
  return new ApiResponse(200, 'Dashboard stats fetched successfully', stats).send(res);
});

const getOverview = asyncHandler(async (req, res) => {
  const overview = await dashboardService.getOverview();
  return new ApiResponse(200, 'Dashboard overview fetched successfully', overview).send(res);
});

module.exports = { getStats, getOverview };
