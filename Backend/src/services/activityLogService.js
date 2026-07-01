const ActivityLog = require('../models/ActivityLog');

const logActivity = async ({ actor, action, targetModel, targetId, description }) => {
  // fire and forget — activity logging should never block or break the main request
  try {
    await ActivityLog.create({ actor, action, targetModel, targetId, description });
  } catch (err) {
    // intentionally swallow errors here, logging failures shouldn't surface to the client
  }
};

const getRecentActivities = async (limit = 10) => {
  return ActivityLog.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate('actor', 'name email');
};

module.exports = { logActivity, getRecentActivities };
