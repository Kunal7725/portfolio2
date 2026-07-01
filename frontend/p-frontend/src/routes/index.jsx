import { createBrowserRouter } from 'react-router-dom';
import PortfolioLayout from '../layouts/PortfolioLayout';
import AdminLayout from '../layouts/AdminLayout';
import DashboardOverview from '../pages/admin/DashboardOverview';

import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import SkillsPage from '../pages/SkillsPage';
import ProjectsPage from '../pages/ProjectsPage';
import ExperiencePage from '../pages/ExperiencePage';
import ContactPage from '../pages/ContactPage';
import NotFoundPage from '../pages/NotFoundPage';

import AdminLoginPage from '../pages/admin/AdminLoginPage';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminProjectsPage from '../pages/admin/AdminProjectsPage';
import AdminSkillsPage from '../pages/admin/AdminSkillsPage';
import AdminExperiencePage from '../pages/admin/AdminExperiencePage';
import AdminCertificationsPage from '../pages/admin/AdminCertificationsPage';
import AdminMessagesPage from '../pages/admin/AdminMessagesPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PortfolioLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'skills', element: <SkillsPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'experience', element: <ExperiencePage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    path: '/admin/login',
    element: <AdminLoginPage />,
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      {
        element: <DashboardOverview />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: 'projects', element: <AdminProjectsPage /> },
          { path: 'skills', element: <AdminSkillsPage /> },
          { path: 'experience', element: <AdminExperiencePage /> },
          { path: 'certifications', element: <AdminCertificationsPage /> },
          { path: 'messages', element: <AdminMessagesPage /> },
        ],
      },
    ],
  },
]);
