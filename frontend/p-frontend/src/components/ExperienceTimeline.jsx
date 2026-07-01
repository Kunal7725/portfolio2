import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin } from 'react-icons/fi';

export default function ExperienceTimeline({ items = [] }) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/30 to-transparent" />

      <div className="space-y-8">
        {items.map((item, i) => (
          <motion.div
            key={item._id || i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="relative pl-12"
          >
            {/* Dot */}
            <div className="absolute left-0 top-1 w-8 h-8 flex items-center justify-center rounded-full bg-blue-500/15 border border-blue-500/30">
              <div className="w-2 h-2 rounded-full bg-blue-400" />
            </div>

            <div className="glass rounded-xl p-5 hover:bg-white/[0.07] transition-all duration-200">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-semibold text-white">{item.title || item.role}</h3>
                  <p className="text-sm text-blue-400 font-medium">{item.company || item.organization}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <FiCalendar size={11} />
                    {item.startDate && new Date(item.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    {' — '}
                    {item.current ? 'Present' : item.endDate && new Date(item.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                  {item.location && (
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <FiMapPin size={11} /> {item.location}
                    </span>
                  )}
                </div>
              </div>
              {item.bullets?.length > 0 ? (
                <ul className="mt-1 space-y-1.5">
                  {item.bullets.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-400 leading-relaxed">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-400/60 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              ) : item.description ? (
                <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
              ) : null}
              {item.technologies?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {item.technologies.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-xs font-mono text-slate-400 bg-white/5 rounded-full">{t}</span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
