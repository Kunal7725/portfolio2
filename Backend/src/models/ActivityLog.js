const mongoose = require('mongoose');

// records admin actions (created a project, published a blog, etc.)
// so the dashboard can show a "Recent Activities" feed
const activityLogSchema = new mongoose.Schema(
  {
    actor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
    },
    action: {
      type: String, // e.g. "CREATED_PROJECT", "UPDATED_PROFILE", "DELETED_BLOG"
      required: true,
    },
    targetModel: {
      type: String, // "Project", "Blog", "Skill" etc.
    },
    targetId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    description: {
      type: String,
    },
  },
  { timestamps: true }
);

activityLogSchema.index({ createdAt: -1 });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
