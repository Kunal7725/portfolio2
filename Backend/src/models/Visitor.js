const mongoose = require('mongoose');

// lightweight visit log, used purely to power the "Total Visitors" dashboard stat
const visitorSchema = new mongoose.Schema(
  {
    ipAddress: {
      type: String,
    },
    userAgent: {
      type: String,
    },
    page: {
      type: String,
      default: '/',
    },
    visitedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: false }
);

visitorSchema.index({ visitedAt: -1 });

module.exports = mongoose.model('Visitor', visitorSchema);
