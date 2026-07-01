import { motion } from 'framer-motion';
import { useFetch } from '../../hooks/useFetch';
import { dashboardService } from '../../services/portfolio';
import { FiFolder, FiCode, FiBriefcase, FiMessageSquare, FiAward, FiUsers } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const STAT_CONFIG = [
  { key: 'projects', label: 'Projects', icon: FiFolder, color: 'blue', path: '/admin/projects' },
  { key: 'skills', label: 'Skills', icon: FiCode, color: 'purple', path: '/admin/skills' },
  { key: 'experience', label: 'Experience', icon: FiBriefcase, color: 'green', path: '/admin/experience' },
  { key: 'certifications', label: 'Certifications', icon: FiAward, color: 'yellow', path: '/admin/certifications' },
  { key: 'messages', label: 'Messages', icon: FiMessageSquare, color: 'pink', path: '/admin/messages' },
  { key: 'visitors', label: 'Visitors', icon: FiUsers, color: 'cyan', path: '#' },
];

const COLOR_MAP = {
  blue: 'text-blue-400 bg-blue-500/15',
  purple: 'text-purple-400 bg-purple-500/15',
  green: 'text-green-400 bg-green-500/15',
  yellow: 'text-yellow-400 bg-yellow-500/15',
  pink: 'text-pink-400 bg-pink-500/15',
  cyan: 'text-cyan-400 bg-cyan-500/15',
};

export default function AdminDashboard() {
  const { data: stats, loading } = useFetch(dashboardService.getStats);

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Portfolio management overview</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {STAT_CONFIG.map(({ key, label, icon: Icon, color, path }, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <Link to={path} className="block glass rounded-xl p-5 hover:bg-white/[0.07] transition-all duration-200 group">
              <div className={`w-10 h-10 flex items-center justify-center rounded-xl ${COLOR_MAP[color]} mb-3`}>
                <Icon size={18} />
              </div>
              <div className="text-2xl font-bold text-white mb-0.5">
                {loading ? (
                  <div className="h-7 w-12 bg-white/5 rounded animate-pulse" />
                ) : (
                  stats?.[key] ?? '—'
                )}
              </div>
              <div className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">{label}</div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="glass rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Add Project', path: '/admin/projects' },
            { label: 'Add Skill', path: '/admin/skills' },
            { label: 'View Messages', path: '/admin/messages' },
          ].map(({ label, path }) => (
            <Link
              key={label}
              to={path}
              className="px-4 py-2 text-sm text-slate-300 glass border border-white/10 hover:bg-white/10 hover:text-white rounded-lg transition-all duration-200"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
