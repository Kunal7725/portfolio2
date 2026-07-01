import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import ExperienceTimeline from '../components/ExperienceTimeline';
import { SkeletonText } from '../components/SkeletonCard';
import { useFetch } from '../hooks/useFetch';
import { experienceService, certificationService, achievementService } from '../services/portfolio';
import { FiAward, FiStar } from 'react-icons/fi';

export default function ExperiencePage() {
  const { data: experience, loading: expLoading } = useFetch(experienceService.getAll);
  const { data: certifications, loading: certLoading } = useFetch(certificationService.getAll);
  const { data: achievements, loading: achLoading } = useFetch(achievementService.getAll);

  const expList = Array.isArray(experience) ? experience : [];
  const certList = Array.isArray(certifications) ? certifications : [];
  const achList = Array.isArray(achievements) ? achievements : [];

  return (
    <div className="pt-24 pb-20 max-w-6xl mx-auto px-6">
      <SectionHeader
        badge="Experience"
        title="Journey So Far"
        subtitle="Internships, training, certifications, and milestones."
      />

      {/* Experience Timeline */}
      <div className="mb-16">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-6">Work Experience</h3>
        {expLoading ? (
          <SkeletonText lines={6} />
        ) : expList.length > 0 ? (
          <ExperienceTimeline items={expList} />
        ) : (
          <ExperienceTimeline items={[
            {
              _id: 'exp1',
              title: 'Full Stack Developer Intern',
              company: 'AI Tech Gen Technology',
              startDate: '2026-06-01',
              current: true,
              location: 'Remote',
              bullets: [
                'Built DashPro, a full-stack internship management platform with 15+ REST endpoints using React.js, Node.js, Express.js, MongoDB, and Socket.io.',
                'Implemented JWT authentication and role-based, multi-admin data isolation across isolated workspaces.',
                'Added real-time messaging, group chat, and notifications using Socket.io for instant updates.',
                'Designed MongoDB schemas, file uploads, and audit logging across 10+ modules for scalability.',
              ],
              technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT'],
            },
            {
              _id: 'exp3',
              title: 'Frontend Developer Intern',
              company: 'Sysslan IT Technology',
              startDate: '2026-03-01',
              endDate: '2026-04-30',
              current: false,
              location: 'Remote',
              bullets: [
                'Completed a one-month frontend internship building and improving UI components using React.js.',
                'Worked on responsive layouts and ensured cross-browser compatibility across multiple pages.',
                'Collaborated remotely with the team using Git and GitHub for version control and code reviews.',
              ],
              technologies: ['React.js', 'JavaScript', 'CSS3', 'Git', 'GitHub'],
            },
            {
              _id: 'exp3',
              title: 'Frontend Developer Intern',
              company: 'Indvibe Infotech Pvt Ltd',
              startDate: '2025-10-15cd ',
              current: true,
              location: 'Indore, India',
              bullets: [
                'Developed responsive frontend applications using React.js, improving UI consistency across 10+ components.',
                'Collaborated with developers to debug production issues and improve application stability.',
                'Integrated REST APIs and handled frontend-backend data flow for core application features.',
                'Used Git and GitHub for version control, feature branching, and collaborative code reviews.',
                'Participated in deployment and maintenance workflows using cloud hosting platforms.',
              ],
              technologies: ['React.js', 'REST APIs', 'Git', 'GitHub'],
            },
          ]} />
        )}
      </div>

      {/* Certifications */}
      <div className="mb-16">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-6">Certifications</h3>
        {certLoading ? (
          <SkeletonText lines={4} />
        ) : certList.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {certList.map((cert, i) => (
              <motion.div
                key={cert._id || i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-xl bg-yellow-500/15 text-yellow-400">
                  <FiAward size={18} />
                </div>
                <div className="min-w-0">
                  <h4 className="font-semibold text-white text-sm truncate">{cert.title}</h4>
                  <p className="text-blue-400 text-xs mt-0.5">{cert.issuingOrganization}</p>
                  {cert.issueDate && (
                    <p className="text-slate-500 text-xs mt-1">
                      {new Date(cert.issueDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </p>
                  )}
                  {cert.credentialUrl && (
                    <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:text-blue-300 mt-1 inline-block transition-colors">
                      View Certificate →
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-slate-500 text-sm">No certifications added yet.</p>
        )}
      </div>

      {/* Achievements */}
      {(achList.length > 0 || !achLoading) && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-6">Achievements</h3>
          {achLoading ? (
            <SkeletonText lines={3} />
          ) : achList.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {achList.map((ach, i) => (
                <motion.div
                  key={ach._id || i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass rounded-xl p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                    <FiStar size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{ach.title}</h4>
                    {ach.description && <p className="text-slate-400 text-xs mt-1 leading-relaxed">{ach.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
