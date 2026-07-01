const mongoose = require('mongoose');

const aboutMeSchema = new mongoose.Schema(
  {
    heading: {
      type: String,
      default: 'About Me',
    },
    description: {
      type: String,
      required: true,
    },
    yearsOfExperience: {
      type: Number,
      default: 0,
    },
    highlights: [
      {
        type: String, // short bullet points, e.g. "Built 3 production-grade SaaS apps"
      },
    ],
    image: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AboutMe', aboutMeSchema);
