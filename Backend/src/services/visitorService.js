const Visitor = require('../models/Visitor');

const recordVisit = async ({ ipAddress, userAgent, page }) => {
  return Visitor.create({ ipAddress, userAgent, page });
};

const getTotalVisitors = async () => {
  return Visitor.countDocuments();
};

module.exports = { recordVisit, getTotalVisitors };
