import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiDownload, FiArrowRight } from 'react-icons/fi';

const TECH_TAGS = ['JavaScript', 'Python', 'React', 'MySQL', 'MongoDB', 'Node.js', 'MERN'];

function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59,130,246,${p.alpha})`;
        ctx.fill();
      });

      // draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(59,130,246,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } } };

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <ParticleCanvas />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B1120]/50 to-[#0B1120]" />
        {/* Glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/8 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 pt-40">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          {/* Badge */}
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-green-400 bg-green-400/10 border border-green-400/20 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1 variants={item} className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-4">
            Hi, I'm{' '}
            <span className="gradient-text">Kunal Mengoliya</span>
          </motion.h1>

          {/* Role */}
          <motion.h2 variants={item} className="text-xl md:text-2xl font-medium text-slate-300 mb-4">
            Java Full Stack Developer
          </motion.h2>

          {/* Tagline */}
          <motion.p variants={item} className="text-base md:text-lg text-slate-400 leading-relaxed mb-8 max-w-2xl">
            Building scalable web applications using JavaScript, MERN, React, and modern technologies.
            Turning complex problems into clean, efficient solutions.
          </motion.p>

          {/* Tech tags */}
          <motion.div variants={item} className="flex flex-wrap gap-2 mb-10">
            {TECH_TAGS.map((tag) => (
              <span key={tag} className="px-3 py-1 text-xs font-mono font-medium text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-full">
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={item} className="flex flex-wrap gap-3 mb-12">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-xl transition-all duration-200 active:scale-95 shadow-lg shadow-blue-500/25"
            >
              View Projects <FiArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 font-medium text-white glass border border-white/10 hover:bg-white/10 rounded-xl transition-all duration-200 active:scale-95"
            >
              Contact Me
            </Link>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 font-medium text-slate-300 glass border border-white/10 hover:bg-white/10 rounded-xl transition-all duration-200 active:scale-95"
            >
              <FiDownload size={16} /> Resume
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={item} className="flex items-center gap-4">
            <a
              href="https://github.com/kunalmengoliya"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              <FiGithub size={18} /> GitHub
            </a>
            <span className="text-white/10">|</span>
            <a
              href="https://linkedin.com/in/kunalmengoliya"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              <FiLinkedin size={18} /> LinkedIn
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-0.5 h-8 bg-gradient-to-b from-blue-400/60 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
