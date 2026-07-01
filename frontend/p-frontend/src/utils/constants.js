export const API_BASE = '/api/v1';

export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SKILLS: '/skills',
  PROJECTS: '/projects',
  EXPERIENCE: '/experience',
  CONTACT: '/contact',
  ADMIN_LOGIN: '/admin/login',
  ADMIN: '/admin',
  ADMIN_PROJECTS: '/admin/projects',
  ADMIN_SKILLS: '/admin/skills',
  ADMIN_EXPERIENCE: '/admin/experience',
  ADMIN_CERTIFICATIONS: '/admin/certifications',
  ADMIN_MESSAGES: '/admin/messages',
  NOT_FOUND: '*',
};

export const NAV_LINKS = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'About', path: ROUTES.ABOUT },
  { label: 'Skills', path: ROUTES.SKILLS },
  { label: 'Projects', path: ROUTES.PROJECTS },
  { label: 'Experience', path: ROUTES.EXPERIENCE },
  { label: 'Contact', path: ROUTES.CONTACT },
];
