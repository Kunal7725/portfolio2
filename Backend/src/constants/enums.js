const PROJECT_STATUS = Object.freeze({
  COMPLETED: 'completed',
  IN_PROGRESS: 'in-progress',
  ARCHIVED: 'archived',
});

const SKILL_CATEGORY = Object.freeze({
  FRONTEND: 'frontend',
  BACKEND: 'backend',
  DATABASE: 'database',
  DEVOPS: 'devops',
  TOOLS: 'tools',
});

const MESSAGE_STATUS = Object.freeze({
  UNREAD: 'unread',
  READ: 'read',
  REPLIED: 'replied',
  ARCHIVED: 'archived',
});

const BLOG_STATUS = Object.freeze({
  DRAFT: 'draft',
  PUBLISHED: 'published',
});

module.exports = {
  PROJECT_STATUS,
  SKILL_CATEGORY,
  MESSAGE_STATUS,
  BLOG_STATUS,
};
