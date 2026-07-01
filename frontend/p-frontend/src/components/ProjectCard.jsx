import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiChevronDown } from 'react-icons/fi';

export default function ProjectCard({ project, index = 0 }) {
  const { title, shortDescription, bullets = [], techStack = [], githubUrl, liveUrl, thumbnail, featured } = project;
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.4, 0, 0.2, 1] }}
      className="border-glow glass rounded-2xl overflow-hidden group hover:bg-white/[0.07] transition-all duration-300 flex flex-col"
    >
      {/* Thumbnail */}
      <div className="relative h-44 bg-gradient-to-br from-blue-500/10 to-purple-500/10 overflow-hidden flex-shrink-0">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-4xl text-white/5 font-bold select-none">
              {title?.charAt(0) ?? 'P'}
            </span>
          </div>
        )}
        {featured && (
          <span className="absolute top-3 right-3 px-2 py-0.5 text-xs font-medium text-yellow-300 bg-yellow-500/15 border border-yellow-500/25 rounded-full">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-semibold text-white text-base mb-2 line-clamp-1">{title}</h3>

        {/* Bullets or short description */}
        {bullets.length > 0 ? (
          <div className="mb-4">
            <ul className="space-y-1.5">
              {(expanded ? bullets : bullets.slice(0, 2)).map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-400/60 flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
            {bullets.length > 2 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-2 flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
              >
                {expanded ? 'Show less' : `+${bullets.length - 2} more`}
                <FiChevronDown size={12} className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
              </button>
            )}
          </div>
        ) : (
          <p className="text-sm text-slate-400 leading-relaxed line-clamp-2 mb-4">{shortDescription}</p>
        )}

        <div className="mt-auto">
          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {techStack.slice(0, 4).map((tech) => (
              <span key={tech} className="px-2 py-0.5 text-xs font-mono text-blue-300 bg-blue-500/10 border border-blue-500/15 rounded-full">
                {tech}
              </span>
            ))}
            {techStack.length > 4 && (
              <span className="px-2 py-0.5 text-xs text-slate-500 bg-white/5 rounded-full">
                +{techStack.length - 4}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm text-slate-300 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-200"
              >
                <FiGithub size={14} /> Code
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm text-white bg-blue-500/80 hover:bg-blue-500 rounded-lg transition-all duration-200"
              >
                <FiExternalLink size={14} /> Live
              </a>
            )}
            {!githubUrl && !liveUrl && (
              <span className="text-xs text-slate-600 italic">Private project</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}