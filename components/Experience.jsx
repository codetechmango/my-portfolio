'use client';

import { motion } from 'framer-motion';
import { BookOpen, Trophy, CheckCircle, Award } from 'lucide-react';

const coursework = [
  'Data Structures & Algorithms',
  'Operating Systems',
  'Database Management Systems',
  'Computer Networks',
  'Compiler Design',
  'Machine Learning',
  'Differential Equations',
  'Complex Variables',
];

export default function Experience() {
  return (
    <section className="py-20 relative bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 transition-colors duration-300" id="experience">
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
            Academic & Honors
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Research & <span className="gradient-text">Achievements</span>
          </h3>
          <p className="mt-4 text-slate-700 dark:text-slate-400 text-base leading-relaxed">
            Academic research contributions, competitive hackathon leadership, and key computer science coursework.
          </p>
        </motion.div>

        {/* Timeline / Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Research Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <BookOpen className="w-24 h-24 text-indigo-600 dark:text-cyan-400" />
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-cyan-300">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-indigo-600 dark:text-cyan-400 font-semibold uppercase tracking-wide">
                  Academic Research • Summer 2025
                </span>
                <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  Smart Home Automation Systems
                </h4>
              </div>
            </div>

            <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 mb-4">
              Student Researcher @ Vellore Institute of Technology, Chennai
            </div>

            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-5">
              Co-authored peer-reviewed research on voice-controlled smart home automation leveraging hardware-software integration.
            </p>

            <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>Engineered voice-activated hardware control using Arduino, Bluetooth HC-05, and MIT App Inventor.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>Validated prototype reliability across response latency, hardware signaling, and power consumption.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>Presented manuscript to academic review committees with acceptance across multiple international conference bodies.</span>
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">Arduino</span>
              <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">Bluetooth HC-05</span>
              <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">MIT App Inventor</span>
              <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">IoT Systems</span>
            </div>
          </motion.div>

          {/* Achievement Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <Trophy className="w-24 h-24 text-indigo-600 dark:text-indigo-400" />
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-cyan-50 dark:bg-cyan-950/80 border border-cyan-200 dark:border-cyan-800/60 text-cyan-600 dark:text-cyan-300">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold uppercase tracking-wide">
                  Hackathon Achievement • Sept 2025
                </span>
                <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  Dataquest 2.0 Hackathon
                </h4>
              </div>
            </div>

            <div className="text-xs font-semibold text-cyan-700 dark:text-cyan-300 mb-4">
              Team Lead • 5th Place out of 91 Teams
            </div>

            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-5">
              Led a high-performing engineering team to build a working prototype within a competitive 24-hour hackathon timeframe.
            </p>

            <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>Secured <strong>5th Place</strong> overall competing against 91 registered developer teams.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>Awarded official <strong>Special Mention 2</strong> recognition by hackathon judging panellists.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>Spearheaded system architecture, rapid backend prototyping, and final pitch deck presentation.</span>
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">Team Leadership</span>
              <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">Rapid Prototyping</span>
              <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">5th / 91 Teams</span>
            </div>
          </motion.div>

        </div>

        {/* Relevant Coursework Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
            <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">Relevant Computer Science Coursework</h4>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {coursework.map((course) => (
              <div
                key={course}
                className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/60 text-xs font-semibold text-slate-800 dark:text-slate-300 flex items-center gap-2 hover:border-indigo-400 dark:hover:border-cyan-500/40 transition-colors shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-cyan-400"></span>
                <span>{course}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
