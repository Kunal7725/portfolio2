const mongoose = require('mongoose');
const { SKILL_CATEGORY } = require('../constants/enums');

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
    },
    category: {
      type: String,
      enum: Object.values(SKILL_CATEGORY),
      required: true,
    },
    proficiency: {
      type: Number, // 0-100, used for progress bars on the frontend
      min: 0,
      max: 100,
      default: 70,
    },
    icon: {
      type: String, // icon name or URL, e.g. "react" for react-icons
      default: null,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

skillSchema.index({ category: 1, displayOrder: 1 });

module.exports = mongoose.model('Skill', skillSchema);
