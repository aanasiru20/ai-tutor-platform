import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

interface CTAProps {
  darkMode: boolean;
  onLaunchTopic: (topic: string) => void;
}

export const CTA: React.FC<CTAProps> = ({ darkMode, onLaunchTopic }) => {
  const [topicInput, setTopicInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topicInput.trim()) {
      onLaunchTopic(topicInput);
    } else {
      onLaunchTopic('Explain Quantum Computing simply');
    }
  };

  return (
    <section className="py-20 relative overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 via-teal-600/20 to-cyan-600/20 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="rounded-3xl p-8 sm:p-12 bg-gradient-to-tr from-slate-900 via-slate-900 to-slate-950 border border-emerald-500/40 shadow-2xl shadow-emerald-950/60 text-center space-y-8 relative overflow-hidden"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Jadebyte AI Learning Suite</span>
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Ready to Learn Anything{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                10x Faster?
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Type any subject below to launch your personal Socratic AI Tutor session in seconds.
            </p>
          </div>

          {/* Quick Topic Form */}
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-3">
            <input
              type="text"
              value={topicInput}
              onChange={(e) => setTopicInput(e.target.value)}
              placeholder="Enter any topic (e.g., 'Linear Algebra Vector Spaces')..."
              className="w-full px-5 py-4 rounded-2xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl font-extrabold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 shadow-lg shadow-emerald-500/30 flex items-center justify-center space-x-2 whitespace-nowrap transition-all transform active:scale-95"
            >
              <span>Launch Tutor</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Badges */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>No Credit Card Required</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Free Instant AI Chat</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Jadebyte Internship Candidate Showcase</span>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
