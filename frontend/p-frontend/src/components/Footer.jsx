import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi';

const SOCIAL = [
  { icon: FiGithub, href: 'https://github.com/kunalmengoliya', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/kunalmengoliya', label: 'LinkedIn' },
  { icon: FiTwitter, href: 'https://twitter.com/kunalmengoliya', label: 'Twitter' },
  { icon: FiMail, href: 'mailto:Kunalmengoliya5@gmail.com', label: 'Email' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#111827]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <Link to="/" className="font-mono text-sm font-medium text-white">
              <span className="text-blue-400">{'<'}</span>KM<span className="text-blue-400">{'/>'}</span>
            </Link>
            <p className="mt-2 text-xs text-slate-500 max-w-xs">
              Building scalable web applications with Java, Spring Boot & React.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {SOCIAL.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-lg glass text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-500">
            © {year} Kunal Mengoliya. All rights reserved.
          </p>
          <p className="text-xs text-slate-600 font-mono">
            Built with React + Spring Boot
          </p>
        </div>
      </div>
    </footer>
  );
}
