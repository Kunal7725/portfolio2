const Profile = require('../models/Profile');

// profile is intentionally a singleton — a portfolio site only has one owner,
// so instead of CRUD with an id we just fetch/upsert the single document
const getProfile = async () => {
  let profile = await Profile.findOne();

  if (!profile) {
    profile = await Profile.create({ fullName: 'Portfolio Owner' });
  }

  return profile;
};

const updateProfile = async (payload) => {
  let profile = await Profile.findOne();

  if (!profile) {
    profile = await Profile.create(payload);
    return profile;
  }

  Object.assign(profile, payload);
  await profile.save();

  return profile;
};

module.exports = { getProfile, updateProfile };
