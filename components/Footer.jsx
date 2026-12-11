'use client';

import { ArrowUp, Github, Linkedin, Mail, Code2 } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900">
          
          {/* Brand & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-400 p-[1px]">
              <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                <Code2 className="w-4 h-4 text-cyan-400" />
              </div>
            </div>
            <div>
              <span className="font-bold text-slate-200 text-sm block">G Sai Kiran</span>
              <span className="text-xs text-slate-400">Integrated M.Tech Software Engineering @ VIT Chennai</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-slate-400 text-sm">
            <a
              href="mailto:kiran18.ganesh@gmail.com"
              className="hover:text-cyan-400 transition-colors"
              title="Email G Sai Kiran"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/codetechmango"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/saikiran1818/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-slate-800 transition-all flex items-center gap-2 text-xs font-semibold shadow-sm"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="flex items-center gap-1.5">
            <span>Designed & Built by</span>
            <span className="text-slate-200 font-semibold">G Sai Kiran</span>
            <span className="text-indigo-400">•</span>
            <span>Integrated M.Tech SE @ VIT Chennai</span>
          </p>

          <p className="text-slate-400 text-[11px]">
            © {new Date().getFullYear()} G Sai Kiran. Built with Next.js, React, Tailwind CSS & Framer Motion.
          </p>
        </div>

      </div>
    </footer>
  );
}
