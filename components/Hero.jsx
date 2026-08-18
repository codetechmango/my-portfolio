'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Mail, Github, Linkedin, Terminal, Sparkles, Shield, Cpu, Cloud, Code } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden" id="hero">
      {/* Background Glow Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/10 via-sky-500/10 to-cyan-400/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/80 text-indigo-700 border border-indigo-200 dark:bg-indigo-950/60 dark:text-cyan-300 dark:border-indigo-800/60 text-xs font-semibold mb-6 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>Available for Software Engineering Roles</span>
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-300" />
            </motion.div>

            {/* Greeting & Name */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-[1.15]"
            >
              <span className="block text-slate-700 dark:text-slate-400 text-lg sm:text-xl lg:text-2xl font-medium mb-1">
                Hi, I'm
              </span>
              <span className="gradient-text">G Sai Kiran</span>
            </motion.h1>

            {/* Subtitle / Role */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-4 flex items-center gap-2 text-indigo-600 dark:text-indigo-300 font-semibold text-lg sm:text-xl"
            >
              <Code className="w-5 h-5 text-indigo-600 dark:text-cyan-400 flex-shrink-0" />
              <span>Integrated M.Tech Software Engineering Student @ VIT Chennai</span>
            </motion.div>

            {/* Tagline Narrative */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-5 text-slate-700 dark:text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl font-normal"
            >
              Specializing in <span className="text-slate-900 dark:text-slate-200 font-semibold">Full-Stack Web Architecture</span>,{' '}
              <span className="text-slate-900 dark:text-slate-200 font-semibold">Cloud Systems</span>,{' '}
              <span className="text-slate-900 dark:text-slate-200 font-semibold">Security</span>, and{' '}
              <span className="text-slate-900 dark:text-slate-200 font-semibold">Applied AI/ML</span>. Building high-performance, resilient digital solutions from code to cloud.
            </motion.p>

            {/* Action Buttons & Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              {/* Primary CTA */}
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              {/* Secondary CTA */}
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-white text-slate-800 border border-slate-300 hover:bg-slate-50 dark:bg-slate-900/80 dark:text-slate-200 dark:border-slate-700/80 dark:hover:bg-slate-800 transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
              >
                <Mail className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                <span>Get in Touch</span>
              </a>

              {/* Quick Social Buttons */}
              <div className="flex items-center gap-2 ml-auto sm:ml-2 pt-2 sm:pt-0">
                <a
                  href="mailto:kiran18.ganesh@gmail.com"
                  title="Email G Sai Kiran"
                  className="p-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-sm dark:bg-slate-900/80 dark:border-slate-800 dark:text-slate-400 dark:hover:text-cyan-400 transition-all duration-300 hover:scale-105"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/codetechmango"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub Profile"
                  className="p-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-sm dark:bg-slate-900/80 dark:border-slate-800 dark:text-slate-400 dark:hover:text-cyan-400 transition-all duration-300 hover:scale-105"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/saikiran1818/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn Profile"
                  className="p-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-sm dark:bg-slate-900/80 dark:border-slate-800 dark:text-slate-400 dark:hover:text-cyan-400 transition-all duration-300 hover:scale-105"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Hero Visual Code Card (Kept crisp and dark for syntax readability) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            {/* Glowing Backdrop behind Code Window */}
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl blur-lg opacity-30 dark:opacity-25 animate-pulse-glow" />

            <div className="relative rounded-2xl p-5 border border-slate-800 bg-slate-950/95 dark:bg-slate-900/90 shadow-2xl overflow-hidden">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" /> profile.py
                  </span>
                </div>
                <div className="text-[10px] font-mono bg-indigo-950 border border-indigo-800/80 text-cyan-300 px-2 py-0.5 rounded-md">
                  VIT CHENNAI
                </div>
              </div>

              {/* Interactive Code Content */}
              <div className="font-mono text-xs sm:text-sm space-y-2 text-slate-300 leading-relaxed">
                <div>
                  <span className="text-purple-400">class</span> <span className="text-cyan-300">SoftwareEngineer</span>:
                </div>
                <div className="pl-4">
                  <span className="text-purple-400">def</span> <span className="text-blue-400">__init__</span>(<span className="text-slate-400">self</span>):
                </div>
                <div className="pl-8">
                  <span className="text-slate-400">self</span>.name = <span className="text-emerald-300">"G Sai Kiran"</span>
                </div>
                <div className="pl-8">
                  <span className="text-slate-400">self</span>.degree = <span className="text-emerald-300">"Integrated M.Tech SE"</span>
                </div>
                <div className="pl-8">
                  <span className="text-slate-400">self</span>.cgpa = <span className="text-amber-300">9.08</span>
                </div>
                <div className="pl-8">
                  <span className="text-slate-400">self</span>.tech_stack = [
                </div>
                <div className="pl-12 text-cyan-300">
                  <span className="text-emerald-300">"Next.js"</span>, <span className="text-emerald-300">"FastAPI"</span>, <span className="text-emerald-300">"PostgreSQL"</span>,
                </div>
                <div className="pl-12 text-cyan-300">
                  <span className="text-emerald-300">"Flutter"</span>, <span className="text-emerald-300">"TensorFlow"</span>
                </div>
                <div className="pl-8">]</div>
                <div className="pl-4 mt-2">
                  <span className="text-purple-400">def</span> <span className="text-blue-400">get_mission</span>(<span className="text-slate-400">self</span>):
                </div>
                <div className="pl-8 text-emerald-300">
                  <span className="text-purple-400">return</span> <span className="text-emerald-300">"Architecting resilient systems & smart solutions."</span>
                </div>
              </div>

              {/* Tech Badges Row */}
              <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap gap-2">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-950 border border-indigo-800 text-xs text-indigo-300">
                  <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Applied AI/ML</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-950 border border-sky-800 text-xs text-sky-300">
                  <Cloud className="w-3.5 h-3.5 text-sky-400" />
                  <span>Cloud Architecture</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-950 border border-cyan-800 text-xs text-cyan-300">
                  <Shield className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Secure APIs</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
