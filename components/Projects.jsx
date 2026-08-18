'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Zap, Smartphone, Home, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'VoltPulse',
    subtitle: 'Smart Electricity Monitoring & Anomaly Analytics Platform',
    category: 'Full-Stack Web Architecture',
    icon: Zap,
    gradient: 'from-amber-500/20 via-indigo-500/20 to-cyan-500/20',
    description:
      'Full-stack smart electricity monitoring platform supporting real-time meter telemetry, billing management, JWT authentication, and automated anomaly detection for irregular power consumption patterns.',
    features: [
      'Real-time IoT meter telemetry ingestion',
      'Automated usage billing & analytics dashboard',
      'JWT Authentication & RBAC security model',
      'Deployed on Render (Backend) & Vercel (Frontend)'
    ],
    tech: ['Next.js', 'FastAPI', 'PostgreSQL', 'Tailwind CSS', 'Vercel', 'Render'],
    github: 'https://github.com/codetechmango/VoltPulse.git',
    demo: 'https://smart-electricity-system-j5lz-n7bc97jb7-codetechmangos-projects.vercel.app',
    titleLink: 'https://smart-electricity-system-j5lz-n7bc97jb7-codetechmangos-projects.vercel.app',
    hasDemo: true,
  },
  {
    title: 'Breed Predictor App',
    subtitle: 'AI-Powered Cross-Platform Animal Classification',
    category: 'Mobile & Applied AI/ML',
    icon: Smartphone,
    gradient: 'from-cyan-500/20 via-sky-500/20 to-indigo-500/20',
    description:
      'Cross-platform Flutter mobile application utilizing TensorFlow computer vision image classification models and Supabase cloud storage for instant, highly accurate animal breed predictions.',
    features: [
      'Real-time camera & gallery image inferencing',
      'TensorFlow Lite embedded vision model',
      'Supabase Cloud Storage & Auth integration',
      'Intuitive UI supporting instant breed insights'
    ],
    tech: ['Flutter', 'TensorFlow', 'Supabase', 'Dart'],
    github: 'https://github.com/codetechmango/breed-predictor.git',
    demo: null,
    titleLink: 'https://github.com/codetechmango/breed-predictor.git',
    hasDemo: false,
  },
  {
    title: 'PGConnect',
    subtitle: 'Accommodation Discovery & Booking Portal',
    category: 'Full-Stack Web Development',
    icon: Home,
    gradient: 'from-emerald-500/20 via-teal-500/20 to-indigo-500/20',
    description:
      'Full-stack accommodation discovery platform enabling users to search, compare, review, and shortlist PG properties with dynamic filtering, optimized relational database schema, and session management.',
    features: [
      'Dynamic property search with multi-parameter filtering',
      'Optimized relational MySQL database design',
      'Secure user session management & review system',
      'Responsive interface built with Bootstrap & JS'
    ],
    tech: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'SQL'],
    github: 'https://github.com/codetechmango/PGConnect.git',
    demo: null,
    titleLink: 'https://github.com/codetechmango/PGConnect.git',
    hasDemo: false,
  },
];

export default function Projects() {
  return (
    <section className="py-20 relative bg-slate-100/40 dark:bg-slate-950/40 border-t border-slate-200 dark:border-slate-900 transition-colors duration-300" id="projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400 mb-2">
            Portfolio Showcase
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Featured <span className="gradient-text">Engineering Projects</span>
          </h3>
          <p className="mt-4 text-slate-700 dark:text-slate-400 text-base leading-relaxed">
            Real-world systems engineered with modern web stacks, scalable APIs, machine learning pipelines, and secure cloud infrastructure.
          </p>
        </motion.div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className="glass-card rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Background Ambient Glow */}
                <div className={`absolute -top-10 -right-10 w-48 h-48 bg-gradient-to-br ${project.gradient} rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity pointer-events-none`} />

                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
                      </div>
                      <span className="text-xs font-mono text-indigo-700 dark:text-cyan-300 bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800/50 px-2.5 py-1 rounded-full font-semibold">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Title & Subtitle with Top-Right Arrow Link */}
                  <a
                    href={project.titleLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group/title"
                  >
                    <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover/title:text-indigo-600 dark:group-hover/title:text-cyan-300 transition-colors flex items-center justify-between">
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover/title:text-indigo-600 dark:group-hover/title:text-cyan-400 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-transform" />
                    </h4>
                  </a>
                  <p className="text-xs text-indigo-600 dark:text-indigo-300/90 font-semibold mt-1 mb-4">
                    {project.subtitle}
                  </p>

                  {/* Detailed Description */}
                  <p className="text-slate-700 dark:text-slate-400 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Feature Bullets */}
                  <div className="space-y-2 mb-6">
                    {project.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-800 dark:text-slate-300">
                        <span className="text-indigo-600 dark:text-cyan-400 font-bold mt-0.5">•</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Tech Tags & Links */}
                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200 dark:border-slate-800/80 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold text-slate-800 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/50"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons Row */}
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${
                        project.hasDemo ? 'flex-1' : 'w-full'
                      } inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-950 dark:hover:text-white transition-all duration-200 shadow-sm`}
                    >
                      <Github className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                      <span>Code Repo</span>
                    </a>

                    {project.hasDemo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 shadow-sm transition-all duration-200"
                      >
                        <ExternalLink className="w-4 h-4 text-slate-950" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
