const AboutMe = require('../models/AboutMe');

const getAboutMe = async () => {
  let aboutMe = await AboutMe.findOne();

  if (!aboutMe) {
    aboutMe = await AboutMe.create({ description: 'Tell visitors about yourself here.' });
  }

  return aboutMe;
};

const updateAboutMe = async (payload) => {
  let aboutMe = await AboutMe.findOne();

  if (!aboutMe) {
    aboutMe = await AboutMe.create(payload);
    return aboutMe;
  }

  Object.assign(aboutMe, payload);
  await aboutMe.save();

  return aboutMe;
};

module.exports = { getAboutMe, updateAboutMe };
