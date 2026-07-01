import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import SkeletonCard from '../components/SkeletonCard';
import { useFetch } from '../hooks/useFetch';
import { projectService } from '../services/portfolio';
import { FiSearch } from 'react-icons/fi';

const FILTERS = ['All', 'Frontend', 'Backend', 'Full Stack'];

const FALLBACK_PROJECTS = [
  {
    _id: 'p1',
    title: 'AI Resume Builder Platform',
    shortDescription: 'AI-powered resume generation with ATS-friendly output and prompt engineering.',
    bullets: [
      'Built an AI-powered resume generation platform using React.js, Node.js, and OpenAI-based workflows.',
      'Implemented ATS-friendly resume generation using prompt engineering and dynamic content rendering.',
      'Developed complete frontend-backend integration with scalable API architecture.',
      'Deployed frontend and backend applications using modern cloud deployment platforms.',
    ],
    techStack: ['React.js', 'Node.js', 'OpenAI API', 'Express.js'],
    featured: true,
    category: 'Full Stack',
  },
  {
    _id: 'p2',
    title: 'DashPro – Enterprise Internship Management Dashboard',
    shortDescription: 'Full-stack internship management platform with real-time messaging and multi-admin workflows.',
    bullets: [
      'Built a full-stack internship management platform supporting multi-admin and multi-user workflows with complete data isolation.',
      'Implemented JWT authentication, role-based access control, assignment tracking, submission review system, and admin invite code onboarding.',
      'Developed real-time direct messaging and group chat functionality using Socket.io with notification support.',
      'Created interactive dashboards with analytics, audit trails, automated reminders, file uploads, and project performance monitoring.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT'],
    featured: true,
    category: 'Full Stack',
  },
  {
    _id: 'p3',
    title: 'SaaS Project Collaboration Platform',
    shortDescription: 'Team collaboration SaaS for managing projects, tasks, files, and communication.',
    bullets: [
      'Designed a SaaS collaboration platform for teams to manage projects, tasks, files, and communication.',
      'Implemented authentication, role-based authorization, and project ownership with secure REST APIs.',
      'Optimized MongoDB queries with indexing and pagination, reducing data-fetch latency on large lists.',
      'Built a responsive React.js interface and deployed the full stack via Git-based workflows.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    featured: false,
    category: 'Full Stack',
  },
  {
    _id: 'p4',
    title: 'QR Code Generator',
    shortDescription: 'A frontend tool to generate QR codes instantly from any text or URL.',
    bullets: [
      'Built a client-side QR code generator using React.js that converts any text or URL into a scannable QR code instantly.',
      'Integrated a QR code generation library for fast, accurate code rendering directly in the browser.',
      'Added one-click download functionality to save the generated QR code as an image.',
      'Deployed as a live public app on Netlify with a clean, responsive UI.',
    ],
    techStack: ['React.js', 'JavaScript', 'CSS3'],
    liveUrl: 'https://qrcodegeneratorbykunal.netlify.app/',
    featured: false,
    category: 'Frontend',
  },
  {
    _id: 'p5',
    title: 'Prompt Manager',
    shortDescription: 'A frontend app to save, categorize, and reuse your AI prompts whenever you need them.',
    bullets: [
      'Built a prompt management app where users can save, organize, and reuse AI prompts categorized by type.',
      'Implemented category-wise filtering so users can quickly find and access the right prompt.',
      'Used localStorage to persist all prompts in the browser — no backend or login required.',
      'Deployed as a live public app on Netlify with a clean, intuitive UI.',
    ],
    techStack: ['React.js', 'JavaScript', 'localStorage', 'CSS3'],
    liveUrl: 'https://promptmanagerbykunal.netlify.app/',
    featured: false,
    category: 'Frontend',
  },
  {
    _id: 'p6',
    title: 'Image Compressor',
    shortDescription: 'A frontend tool to compress images in the browser without uploading to any server.',
    bullets: [
      'Built a client-side image compression tool using React.js and the browser Canvas API — no server required.',
      'Supports drag & drop and file input for JPEG, PNG, and WebP formats with real-time preview.',
      'Allows users to control compression quality via a slider and see before/after file size comparison.',
      'Implemented instant download of the compressed image with a single click.',
    ],
    techStack: ['React.js', 'Canvas API', 'JavaScript', 'CSS3'],
    liveUrl: 'https://image-comprasor.netlify.app/',
    featured: false,
    category: 'Frontend',
  },
  {
    _id: 'p7',
    title: 'LinkedIn Portfolio Analyzer',
    shortDescription: 'Paste your LinkedIn profile and get AI-powered analysis and suggestions instantly.',
    bullets: [
      'Built a tool where users paste their LinkedIn profile text and select an analysis option to get AI-generated insights.',
      'Offers multiple analysis modes like profile strength, skill gaps, bio improvement, and job match suggestions.',
      'Integrated OpenAI API to process the pasted profile content and return structured, actionable feedback.',
      'Built fully on the frontend with a clean UI — no login or backend required.',
    ],
    techStack: ['React.js', 'OpenAI API', 'JavaScript', 'CSS3'],
    featured: false,
    category: 'Frontend',
  },
];

export default function ProjectsPage() {
  const { data, loading } = useFetch(projectService.getAll);
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');

  const projects = useMemo(() => {
    const list = Array.isArray(data) ? data : data?.projects ?? [];
    return list.length > 0 ? list : FALLBACK_PROJECTS;
  }, [data]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch =
        search === '' ||
        p.title?.toLowerCase().includes(search.toLowerCase()) ||
        p.techStack?.some((t) => t.toLowerCase().includes(search.toLowerCase()));

      const matchesFilter =
        activeFilter === 'All' ||
        p.category?.toLowerCase() === activeFilter.toLowerCase() ||
        p.techStack?.some((t) => {
          if (activeFilter === 'Frontend') return ['react', 'javascript', 'html', 'css', 'tailwind'].includes(t.toLowerCase());
          if (activeFilter === 'Backend') return ['java', 'spring boot', 'node.js', 'express'].includes(t.toLowerCase());
          return true;
        });

      return matchesSearch && matchesFilter;
    });
  }, [projects, activeFilter, search]);

  const featured = filtered.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <div className="pt-24 pb-20 max-w-6xl mx-auto px-6">
      <SectionHeader
        badge="Portfolio"
        title="My Projects"
        subtitle="A collection of projects I've built and shipped."
      />

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <div className="relative flex-1 max-w-sm">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-all"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 text-sm rounded-xl transition-all duration-200 ${
                activeFilter === f
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                  : 'glass text-slate-400 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
          <p className="text-slate-500 text-sm">No projects found. Try adjusting your search or filter.</p>
        </motion.div>
      ) : (
        <>
          {featured.length > 0 && (
            <div className="mb-10">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">⭐ Featured</h3>
              <div className="grid md:grid-cols-3 gap-5">
                {featured.map((p, i) => <ProjectCard key={p._id} project={p} index={i} />)}
              </div>
            </div>
          )}

          {rest.length > 0 && (
            <div>
              {featured.length > 0 && (
                <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">All Projects</h3>
              )}
              <div className="grid md:grid-cols-3 gap-5">
                {rest.map((p, i) => <ProjectCard key={p._id} project={p} index={i} />)}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );

}
