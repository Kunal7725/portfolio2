import { motion } from 'framer-motion';
import { useFetch } from '../../hooks/useFetch';
import { contactService } from '../../services/portfolio';
import { FiMail, FiUser, FiCalendar } from 'react-icons/fi';

export default function AdminMessagesPage() {
  const { data, loading } = useFetch(contactService.getAll);
  const messages = Array.isArray(data) ? data : data?.messages ?? [];

  return (
    <div className="max-w-3xl">
      <h2 className="text-xl font-bold text-white mb-6">Messages</h2>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass rounded-xl p-5 animate-pulse">
              <div className="h-4 bg-white/5 rounded w-1/3 mb-2" />
              <div className="h-3 bg-white/5 rounded w-full mb-1" />
              <div className="h-3 bg-white/5 rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="glass rounded-xl p-10 text-center">
          <FiMail className="mx-auto text-slate-600 mb-3" size={32} />
          <p className="text-slate-500 text-sm">No messages yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg, i) => (
            <motion.div
              key={msg._id || i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className={`glass rounded-xl p-5 ${!msg.isRead ? 'border-l-2 border-blue-500' : ''}`}
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <FiUser size={13} className="text-slate-500" />
                    <span className="text-sm font-semibold text-white">{msg.name}</span>
                    {!msg.isRead && <span className="px-1.5 py-0.5 text-xs text-blue-400 bg-blue-500/15 rounded-full">New</span>}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <FiMail size={11} className="text-slate-600" />
                    <span className="text-xs text-slate-500">{msg.email}</span>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-xs text-slate-600 flex-shrink-0">
                  <FiCalendar size={11} />
                  {msg.createdAt && new Date(msg.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-300 mb-1">{msg.subject}</p>
              <p className="text-sm text-slate-400 leading-relaxed">{msg.message}</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
