const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
    employmentType: {
      type: String, // "Full-time", "Internship", "Remote", "Contract"
      default: 'Full-time',
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      default: null, // null means currently working here
    },
    isCurrent: {
      type: Boolean,
      default: false,
    },
    description: [
      {
        type: String, // bullet points describing responsibilities/achievements
      },
    ],
    companyLogo: {
      type: String,
      default: null,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

experienceSchema.index({ startDate: -1 });

module.exports = mongoose.model('Experience', experienceSchema);
