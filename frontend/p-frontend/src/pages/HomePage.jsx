import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import ProjectCard from '../components/ProjectCard';
import SkeletonCard from '../components/SkeletonCard';
import SectionHeader from '../components/SectionHeader';
import { useFetch } from '../hooks/useFetch';
import { projectService, skillService } from '../services/portfolio';
import { FiArrowRight } from 'react-icons/fi';

const STATS = [
  { value: '10+', label: 'Projects Built' },
  { value: '2+', label: 'Years Learning' },
  { value: '5+', label: 'Technologies' },
  { value: '100%', label: 'Commitment' },
];

export default function HomePage() {
  const { data: projectsData, loading: projectsLoading } = useFetch(
    () => projectService.getAll({ featured: true, limit: 3 })
  );
  const { data: skillsData, loading: skillsLoading } = useFetch(skillService.getAll);

  const featuredProjects = Array.isArray(projectsData) ? projectsData : projectsData?.projects ?? [];
  const allSkills = Array.isArray(skillsData) ? skillsData : [];
  const topSkills = allSkills.slice(0, 12);

  return (
    <>
      <HeroSection />

      {/* Stats */}
      <section className="py-16 border-y border-white/5 bg-[#111827]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold gradient-text mb-1">{value}</div>
                <div className="text-sm text-slate-500">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <SectionHeader
            badge="Portfolio"
            title="Featured Projects"
            subtitle="A selection of my recent work."
            className="mb-0"
          />
          <Link
            to="/projects"
            className="hidden md:inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            All projects <FiArrowRight size={14} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {projectsLoading
            ? [1, 2, 3].map((i) => <SkeletonCard key={i} />)
            : featuredProjects.map((p, i) => <ProjectCard key={p._id} project={p} index={i} />)}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
            View all projects <FiArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Skills Preview */}
      <section className="py-20 bg-[#111827]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <SectionHeader badge="Tech Stack" title="Skills & Tools" className="mb-0" />
            <Link to="/skills" className="hidden md:inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
              View all <FiArrowRight size={14} />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {skillsLoading
              ? Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="h-8 w-20 bg-white/5 rounded-full animate-pulse" />
                ))
              : topSkills.map((skill, i) => (
                  <motion.span
                    key={skill._id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    className="px-4 py-2 text-sm font-medium text-slate-300 glass border border-white/8 rounded-full hover:border-blue-500/40 hover:text-white transition-all duration-200 cursor-default"
                  >
                    {skill.name}
                  </motion.span>
                ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-10 md:p-16 text-center border border-blue-500/10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-transparent pointer-events-none" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative">
            Let's build something great
          </h2>
          <p className="text-slate-400 mb-8 max-w-md mx-auto relative">
            Open to full-time roles, internships, and freelance projects.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap relative">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-xl transition-all duration-200 active:scale-95 shadow-lg shadow-blue-500/25"
            >
              Get in touch <FiArrowRight size={16} />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 font-medium text-slate-300 glass border border-white/10 hover:bg-white/10 rounded-xl transition-all duration-200"
            >
              See my work
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
