const Skill = require('../models/Skill');
const createCrudService = require('./crudServiceFactory');

const baseService = createCrudService(Skill, 'Skill');

// frontend usually wants skills grouped by category rather than one flat list
const getGroupedByCategory = async () => {
  const skills = await Skill.find().sort({ category: 1, displayOrder: 1 });

  const grouped = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return grouped;
};

module.exports = {
  ...baseService,
  getGroupedByCategory,
};
