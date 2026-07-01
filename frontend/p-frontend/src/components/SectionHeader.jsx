import { motion } from 'framer-motion';

export default function SectionHeader({ badge, title, subtitle, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${className}`}
    >
      {badge && (
        <span className="inline-block px-3 py-1 text-xs font-mono font-medium text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full mb-3">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-slate-400 text-base max-w-xl leading-relaxed">{subtitle}</p>}
    </motion.div>
  );
}
