const Project = require('../models/Project');
const Skill = require('../models/Skill');
const ContactMessage = require('../models/ContactMessage');
const visitorService = require('./visitorService');
const activityLogService = require('./activityLogService');
const { MESSAGE_STATUS } = require('../constants/enums');

const getStats = async () => {
  const [totalProjects, totalSkills, totalVisitors, totalMessages, unreadMessages] = await Promise.all([
    Project.countDocuments(),
    Skill.countDocuments(),
    visitorService.getTotalVisitors(),
    ContactMessage.countDocuments(),
    ContactMessage.countDocuments({ status: MESSAGE_STATUS.UNREAD }),
  ]);

  return {
    totalProjects,
    totalSkills,
    totalVisitors,
    totalMessages,
    unreadMessages,
  };
};

const getOverview = async () => {
  const [stats, recentActivities] = await Promise.all([
    getStats(),
    activityLogService.getRecentActivities(10),
  ]);

  return { stats, recentActivities };
};

module.exports = { getStats, getOverview };
