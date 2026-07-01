import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  FiGrid, FiFolder, FiCode, FiBriefcase, FiAward,
  FiMessageSquare, FiLogOut, FiMenu, FiX, FiUser
} from 'react-icons/fi';

const NAV = [
  { icon: FiGrid, label: 'Overview', path: '/admin' },
  { icon: FiFolder, label: 'Projects', path: '/admin/projects' },
  { icon: FiCode, label: 'Skills', path: '/admin/skills' },
  { icon: FiBriefcase, label: 'Experience', path: '/admin/experience' },
  { icon: FiAward, label: 'Certifications', path: '/admin/certifications' },
  { icon: FiMessageSquare, label: 'Messages', path: '/admin/messages' },
];

function Sidebar({ collapsed, onClose }) {
  const { logout, admin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <aside className={`flex flex-col h-full bg-[#111827] border-r border-white/5 ${collapsed ? 'w-16' : 'w-56'} transition-all duration-300`}>
      {/* Logo */}
      <div className={`p-4 border-b border-white/5 flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
        {!collapsed && <span className="font-mono text-sm font-medium text-white"><span className="text-blue-400">{'<'}</span>KM<span className="text-blue-400">{'/>'}</span></span>}
        {collapsed && <span className="font-mono text-xs font-bold text-blue-400">KM</span>}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2 space-y-0.5">
        {NAV.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/admin'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                isActive ? 'bg-blue-500/15 text-blue-400' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <Icon size={16} className="flex-shrink-0" />
            {!collapsed && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="p-2 border-t border-white/5">
        {!collapsed && (
          <div className="flex items-center gap-2 px-3 py-2 mb-1">
            <div className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-500/20 text-blue-400">
              <FiUser size={13} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">{admin?.name || 'Admin'}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200"
        >
          <FiLogOut size={16} className="flex-shrink-0" />
          {!collapsed && 'Logout'}
        </button>
      </div>
    </aside>
  );
}

export default function DashboardOverview() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B1120] flex">
      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-col h-screen sticky top-0">
        <Sidebar collapsed={collapsed} onClose={() => {}} />
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <motion.div
            initial={{ x: -256 }}
            animate={{ x: 0 }}
            exit={{ x: -256 }}
            className="flex flex-col h-full"
          >
            <Sidebar collapsed={false} onClose={() => setSidebarOpen(false)} />
          </motion.div>
          <div className="flex-1 bg-black/50" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center gap-4 px-4 py-3 border-b border-white/5 bg-[#111827]">
          <button onClick={() => setSidebarOpen(true)} className="text-slate-400 hover:text-white transition-colors">
            <FiMenu size={20} />
          </button>
          <span className="font-mono text-sm font-medium text-white"><span className="text-blue-400">{'<'}</span>KM<span className="text-blue-400">{'/>'}</span></span>
        </div>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
