import { useMemo } from 'react';
import SectionHeader from '../components/SectionHeader';
import SkillGroup from '../components/SkillGroup';
import { SkeletonText } from '../components/SkeletonCard';
import { useFetch } from '../hooks/useFetch';
import { skillService } from '../services/portfolio';

const FALLBACK_SKILLS = [
  // Languages
  { _id: 'l1', name: 'Python', category: 'languages', proficiency: 82 },
  { _id: 'l2', name: 'JavaScript', category: 'languages', proficiency: 88 },
  { _id: 'l3', name: 'HTML5', category: 'languages', proficiency: 95 },
  { _id: 'l4', name: 'CSS3', category: 'languages', proficiency: 90 },
  { _id: 'l5', name: 'SQL', category: 'languages', proficiency: 80 },
  // Frontend
  { _id: 'f1', name: 'React.js', category: 'frontend', proficiency: 88 },
  { _id: 'f2', name: 'Tailwind CSS', category: 'frontend', proficiency: 85 },
  { _id: 'f3', name: 'Responsive UI', category: 'frontend', proficiency: 90 },
  // Backend
  { _id: 'b1', name: 'Node.js', category: 'backend', proficiency: 85 },
  { _id: 'b2', name: 'Express.js', category: 'backend', proficiency: 83 },
  { _id: 'b3', name: 'REST APIs', category: 'backend', proficiency: 90 },
  { _id: 'b4', name: 'Socket.io', category: 'backend', proficiency: 75 },
  { _id: 'b5', name: 'JWT Auth', category: 'backend', proficiency: 82 },
  // AI & LLM
  { _id: 'ai1', name: 'OpenAI API', category: 'ai', proficiency: 80 },
  { _id: 'ai2', name: 'Prompt Engineering', category: 'ai', proficiency: 85 },
  { _id: 'ai3', name: 'AI Workflows', category: 'ai', proficiency: 78 },
  { _id: 'ai4', name: 'LLM Integrations', category: 'ai', proficiency: 77 },
  // Database
  { _id: 'd1', name: 'MongoDB', category: 'database', proficiency: 85 },
  { _id: 'd2', name: 'MySQL', category: 'database', proficiency: 80 },
  // Developer Tools
  { _id: 't1', name: 'Git', category: 'tools', proficiency: 90 },
  { _id: 't2', name: 'GitHub', category: 'tools', proficiency: 90 },
  { _id: 't3', name: 'VS Code', category: 'tools', proficiency: 92 },
  { _id: 't4', name: 'Postman', category: 'tools', proficiency: 88 },
  // Deployment & Cloud
  { _id: 'c1', name: 'Render', category: 'deployment', proficiency: 80 },
  { _id: 'c2', name: 'Netlify', category: 'deployment', proficiency: 82 },
  { _id: 'c3', name: 'Vercel', category: 'deployment', proficiency: 83 },
  { _id: 'c4', name: 'Cloud IDEs', category: 'deployment', proficiency: 75 },
  // Core Skills
  { _id: 'cs1', name: 'Debugging', category: 'core', proficiency: 88 },
  { _id: 'cs2', name: 'API Integration', category: 'core', proficiency: 90 },
  { _id: 'cs3', name: 'Real-Time Systems', category: 'core', proficiency: 78 },
  { _id: 'cs4', name: 'Pair Programming', category: 'core', proficiency: 85 },
  { _id: 'cs5', name: 'Remote Collaboration', category: 'core', proficiency: 88 },
];

export default function SkillsPage() {
  const { data, loading } = useFetch(skillService.getAll);

  const skills = useMemo(() => {
    const list = Array.isArray(data) ? data : [];
    return list.length > 0 ? list : FALLBACK_SKILLS;
  }, [data]);

  const grouped = useMemo(() => {
    return skills.reduce((acc, skill) => {
      const cat = skill.category || 'other';
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(skill);
      return acc;
    }, {});
  }, [skills]);

  return (
    <div className="pt-24 pb-20 max-w-6xl mx-auto px-6">
      <SectionHeader
        badge="Tech Stack"
        title="Skills & Technologies"
        subtitle="Technologies I work with to build full-stack solutions."
      />

      {loading ? (
        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="glass rounded-2xl p-6">
              <SkeletonText lines={5} />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(grouped).map(([category, items]) => (
            <SkillGroup key={category} category={category} skills={items} />
          ))}
        </div>
      )}
    </div>
  );
}
