import { motion } from 'framer-motion';
import { useFetch } from '../hooks/useFetch';
import { aboutService, educationService } from '../services/portfolio';
import SectionHeader from '../components/SectionHeader';
import { SkeletonText } from '../components/SkeletonCard';
import { FiBook, FiTarget, FiUser, FiBriefcase } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const FALLBACK_ABOUT = {
  bio: "I'm a passionate Java Full Stack Developer with a strong foundation in building robust, scalable web applications. My journey started with a love for problem-solving and has grown into expertise across the full development stack.",
  story: "From writing my first Java program to deploying full-stack applications, every step has been driven by curiosity and a desire to create meaningful software. I enjoy the challenge of translating complex requirements into clean, maintainable code.",
  goals: "My goal is to join a forward-thinking team where I can contribute to building impactful products while continuously growing as an engineer.",
};

export default function AboutPage() {
  const { data: about, loading: aboutLoading } = useFetch(aboutService.get);
  const { data: education, loading: eduLoading } = useFetch(educationService.getAll);

  const aboutData = about ?? FALLBACK_ABOUT;
  const eduList = Array.isArray(education) ? education : [];

  return (
    <div className="pt-24 pb-20 max-w-6xl mx-auto px-6">
      <SectionHeader badge="About Me" title="My Story" subtitle="A developer who believes clean code is an art form." />

      <div className="grid md:grid-cols-5 gap-10 mb-16">
        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-2"
        >
          <div className="glass rounded-2xl p-6 sticky top-24">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg shadow-blue-500/20">
              KM
            </div>
            <h3 className="font-bold text-white text-lg">Kunal Mengoliya</h3>
            <p className="text-blue-400 text-sm mb-4">Java Full Stack Developer</p>
            <div className="space-y-2 text-sm text-slate-400">
              <p>📍 India</p>
              <p>📧 Kunalmengoliya5@gmail.com</p>
              <p>🎯 Open to opportunities</p>
            </div>
            <div className="mt-5 pt-5 border-t border-white/5 flex gap-2">
              <Link to="/contact" className="flex-1 text-center px-4 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-all duration-200">
                Contact
              </Link>
              <a href="/resume.pdf" download className="flex-1 text-center px-4 py-2 text-sm font-medium text-slate-300 glass border border-white/10 hover:bg-white/10 rounded-lg transition-all duration-200">
                Resume
              </a>
            </div>
          </div>
        </motion.div>

        {/* Story content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-3 space-y-6"
        >
          {aboutLoading ? (
            <SkeletonText lines={8} />
          ) : (
            <>
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                    <FiUser size={16} />
                  </div>
                  <h3 className="font-semibold text-white">Who I Am</h3>
                </div>
                <p className="text-slate-400 leading-relaxed">{aboutData.bio}</p>
              </div>

              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-purple-500/15 text-purple-400">
                    <FiBriefcase size={16} />
                  </div>
                  <h3 className="font-semibold text-white">My Journey</h3>
                </div>
                <p className="text-slate-400 leading-relaxed">{aboutData.story}</p>
              </div>

              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-green-500/15 text-green-400">
                    <FiTarget size={16} />
                  </div>
                  <h3 className="font-semibold text-white">Career Goals</h3>
                </div>
                <p className="text-slate-400 leading-relaxed">{aboutData.goals}</p>
              </div>
            </>
          )}
        </motion.div>
      </div>

      {/* Education */}
      <div>
        <SectionHeader badge="Education" title="Academic Background" />
        {eduLoading ? (
          <SkeletonText lines={4} />
        ) : eduList.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-5">
            {eduList.map((edu, i) => (
              <motion.div
                key={edu._id || i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 flex-shrink-0">
                    <FiBook size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{edu.degree}</h3>
                    <p className="text-blue-400 text-sm">{edu.institution}</p>
                    <p className="text-slate-500 text-xs mt-1">
                      {edu.startYear} — {edu.endYear || 'Present'} {edu.grade && `· ${edu.grade}`}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Fallback education */
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { degree: 'Bachelor of Technology', institution: 'Computer Science & Engineering', startYear: '2021', endYear: '2025', grade: 'CGPA: 7.5+' },
              { degree: 'Higher Secondary (12th)', institution: 'Science Stream', startYear: '2019', endYear: '2021', grade: '75%' },
            ].map((edu, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 flex-shrink-0">
                    <FiBook size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{edu.degree}</h3>
                    <p className="text-blue-400 text-sm">{edu.institution}</p>
                    <p className="text-slate-500 text-xs mt-1">{edu.startYear} — {edu.endYear} · {edu.grade}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
