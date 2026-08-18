'use client';

import { motion } from 'framer-motion';
import { Code, Monitor, Server, ShieldCheck, Cpu } from 'lucide-react';

const skillCategories = [
  {
    category: 'Programming Languages',
    description: 'Core logic & algorithmic problem solving',
    icon: Code,
    gradient: 'from-indigo-500/20 via-purple-500/20 to-pink-500/20',
    accentColor: 'text-indigo-600 dark:text-indigo-400',
    skills: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'PHP', 'SQL'],
  },
  {
    category: 'Frontend & Mobile',
    description: 'Modern, responsive UIs and cross-platform mobile apps',
    icon: Monitor,
    gradient: 'from-cyan-500/20 via-sky-500/20 to-blue-500/20',
    accentColor: 'text-cyan-600 dark:text-cyan-400',
    skills: ['Next.js', 'React.js', 'Flutter', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Backend & Cloud',
    description: 'Scalable APIs, relational databases & serverless platforms',
    icon: Server,
    gradient: 'from-sky-500/20 via-teal-500/20 to-emerald-500/20',
    accentColor: 'text-sky-600 dark:text-sky-400',
    skills: ['FastAPI', 'PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Vercel', 'Render', 'REST APIs'],
  },
  {
    category: 'Security, ML & Dev Tools',
    description: 'Secure authentication, data science & version control',
    icon: ShieldCheck,
    gradient: 'from-purple-500/20 via-indigo-500/20 to-cyan-500/20',
    accentColor: 'text-purple-600 dark:text-purple-400',
    skills: ['JWT Authentication', 'TensorFlow', 'Pandas', 'NumPy', 'Git', 'GitHub'],
  },
];

export default function Skills() {
  return (
    <section className="py-20 relative transition-colors duration-300" id="skills">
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
            Technical Proficiency
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Skills & <span className="gradient-text">Technologies</span>
          </h3>
          <p className="mt-4 text-slate-700 dark:text-slate-400 text-base leading-relaxed">
            A comprehensive toolbox enabling full-stack development, cloud deployment, machine learning integration, and secure microservices.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, catIdx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIdx * 0.1, duration: 0.5 }}
                className="glass-card rounded-2xl p-6 relative group overflow-hidden"
              >
                {/* Background Accent Glow */}
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl ${cat.gradient} rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition-opacity pointer-events-none`} />

                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/60 flex items-center justify-center shadow-sm">
                    <Icon className={`w-5 h-5 ${cat.accentColor}`} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">{cat.category}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{cat.description}</p>
                  </div>
                </div>

                {/* Skill Pills */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-800 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-cyan-500/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-700 dark:hover:text-cyan-300 transition-all duration-200 shadow-sm cursor-default flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400"></span>
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-12 text-center p-6 rounded-2xl glass-card flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-left">
            <Cpu className="w-6 h-6 text-indigo-600 dark:text-cyan-400 flex-shrink-0" />
            <div>
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-200 block">Continuously Expanding Technical Frontiers</span>
              <span className="text-xs text-slate-600 dark:text-slate-400">Currently exploring cloud microservices orchestration and serverless edge functions.</span>
            </div>
          </div>
          <div className="text-xs font-mono font-semibold text-indigo-700 dark:text-cyan-300 bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800/60 px-3 py-1.5 rounded-full">
            Git & GitHub Verified Workflow
          </div>
        </motion.div>

      </div>
    </section>
  );
}
