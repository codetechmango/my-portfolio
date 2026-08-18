'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Layers, Server, Brain, ShieldCheck, CheckCircle2 } from 'lucide-react';

const stats = [
  { label: 'CGPA @ VIT Chennai', value: '9.08 / 10', icon: GraduationCap, detail: 'Integrated M.Tech SE' },
  { label: 'Class XII (CBSE)', value: '94.4%', icon: Award, detail: 'SKNS PMC VV' },
  { label: 'Class X (CBSE)', value: '90.0%', icon: Award, detail: 'SKNS PMC VV' },
  { label: 'Hackathon Rank', value: '5th Place', icon: BookOpen, detail: 'Dataquest 2.0 (91 Teams)' },
];

const corePillars = [
  {
    title: 'Full-Stack Architecture',
    description: 'Building end-to-end web applications with Next.js, React, FastAPI, PHP, and responsive Tailwind UI.',
    icon: Layers,
  },
  {
    title: 'Cloud & Database Infrastructure',
    description: 'Designing scalable SQL (PostgreSQL, MySQL) & NoSQL schema deployed on Vercel, Render, and Supabase.',
    icon: Server,
  },
  {
    title: 'Applied Machine Learning',
    description: 'Integrating TensorFlow computer vision models and telemetry anomaly detection into production platforms.',
    icon: Brain,
  },
  {
    title: 'Security & RESTful APIs',
    description: 'Implementing JWT authentication, OAuth session management, and microservice communication patterns.',
    icon: ShieldCheck,
  },
];

export default function About() {
  return (
    <section className="py-20 relative bg-slate-100/60 dark:bg-slate-950/60 border-y border-slate-200 dark:border-slate-900 transition-colors duration-300" id="about">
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
            About Me
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Architecting Resilient Software & <span className="gradient-text">Intelligent Systems</span>
          </h3>
          <p className="mt-4 text-slate-700 dark:text-slate-400 text-base leading-relaxed">
            Passionate software engineer with a strong academic foundation at VIT Chennai and hands-on experience building production-grade web, mobile, and cloud applications.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="glass-card rounded-2xl p-5 relative overflow-hidden group transition-all duration-300"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Icon className="w-12 h-12 text-indigo-600 dark:text-cyan-400" />
                </div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/60 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight font-mono">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 mt-1">{stat.label}</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{stat.detail}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Narrative & Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-gradient-to-tr from-indigo-600/20 to-cyan-500/20 border border-indigo-500/30">
                  <GraduationCap className="w-6 h-6 text-indigo-600 dark:text-cyan-300" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">Integrated M.Tech Software Engineering</h4>
                  <p className="text-xs text-indigo-600 dark:text-indigo-300 font-semibold">Vellore Institute of Technology, Chennai (2023 – 2028)</p>
                </div>
              </div>

              <div className="space-y-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I am an Integrated M.Tech student at VIT Chennai maintaining an academic standing of <span className="text-indigo-600 dark:text-cyan-300 font-bold">9.08/10 CGPA</span>. My focus spans end-to-end full-stack web and mobile development, secure API architectures, and cloud-native deployments.
                </p>
                <p>
                  From building smart telemetry applications like <span className="text-slate-900 dark:text-slate-100 font-bold">VoltPulse</span> to cross-platform mobile apps with embedded TensorFlow models like <span className="text-slate-900 dark:text-slate-100 font-bold">Breed Predictor</span>, I bridge complex backend logic with intuitive, pixel-perfect user interfaces.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-cyan-400 flex-shrink-0" />
                <span>Solid grounding in DSA, OS, DBMS, Networks, and Machine Learning.</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-cyan-400 flex-shrink-0" />
                <span>Co-authored peer-reviewed research on IoT Smart Home Automation.</span>
              </div>
            </div>
          </motion.div>

          {/* Pillars Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {corePillars.map((pillar, idx) => {
              const PillarIcon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="glass-card rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex items-center justify-center mb-3">
                      <PillarIcon className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
                    </div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">{pillar.title}</h5>
                    <p className="text-xs text-slate-700 dark:text-slate-400 leading-relaxed">{pillar.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
