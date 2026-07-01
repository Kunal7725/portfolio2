import { motion } from 'framer-motion';

const CATEGORY_COLORS = {
  languages:  'text-sky-400 bg-sky-500/10 border-sky-500/20',
  frontend:   'text-blue-400 bg-blue-500/10 border-blue-500/20',
  backend:    'text-purple-400 bg-purple-500/10 border-purple-500/20',
  ai:         'text-pink-400 bg-pink-500/10 border-pink-500/20',
  database:   'text-green-400 bg-green-500/10 border-green-500/20',
  tools:      'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  deployment: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  core:       'text-teal-400 bg-teal-500/10 border-teal-500/20',
  default:    'text-slate-400 bg-white/5 border-white/10',
};

const CATEGORY_LABELS = {
  languages:  'Languages',
  frontend:   'Frontend',
  backend:    'Backend',
  ai:         'AI & LLM Tools',
  database:   'Database',
  tools:      'Developer Tools',
  deployment: 'Deployment & Cloud',
  core:       'Core Skills',
};

function SkillBar({ skill, delay }) {
  const color = CATEGORY_COLORS[skill.category?.toLowerCase()] || CATEGORY_COLORS.default;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay }}
      className="group"
    >
      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${color} hover:scale-105 transition-transform duration-200 cursor-default`}>
        <span className="text-sm font-medium">{skill.name}</span>
        {skill.proficiency && (
          <span className="ml-auto text-xs opacity-60 font-mono">{skill.proficiency}%</span>
        )}
      </div>
    </motion.div>
  );
}

export default function SkillGroup({ category, skills }) {
  const color = CATEGORY_COLORS[category?.toLowerCase()] || CATEGORY_COLORS.default;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className={`text-xs font-semibold uppercase tracking-widest mb-4 ${color.split(' ')[0]}`}>
        {CATEGORY_LABELS[category?.toLowerCase()] ?? category}
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {skills.map((skill, i) => (
          <SkillBar key={skill._id || skill.name} skill={skill} delay={i * 0.05} />
        ))}
      </div>
    </motion.div>
  );
}
