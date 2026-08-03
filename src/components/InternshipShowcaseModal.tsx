import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Award, Sparkles, Code2, BrainCircuit, Rocket, CheckCircle2, MessageSquareText } from 'lucide-react';

interface InternshipShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToChat: () => void;
  darkMode: boolean;
}

export const InternshipShowcaseModal: React.FC<InternshipShowcaseModalProps> = ({
  isOpen,
  onClose,
  onNavigateToChat,
  darkMode,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-3xl border shadow-2xl relative ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-800/20 transition-all text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Content */}
          <div className="space-y-6">
            
            {/* Header Badge */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 p-0.5 shadow-md shadow-emerald-500/30">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <Award className="w-6 h-6 text-emerald-400" />
                </div>
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
                  Internship Candidate Showcase
                </span>
                <h3 className="text-2xl font-black tracking-tight">
                  Jadebyte AI Learning Suite
                </h3>
              </div>
            </div>

            <div className={`p-4 rounded-2xl border text-xs leading-relaxed space-y-2 ${
              darkMode ? 'bg-slate-800/60 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}>
              <p className="font-semibold text-emerald-400 text-sm">
                👋 Hello Jadebyte Engineering & Product Team!
              </p>
              <p>
                I built this high-performance landing page and interactive Socratic AI Tutor widget as a demonstration of my product craftsmanship, design taste, and technical engineering skills for the Jadebyte internship application.
              </p>
            </div>

            {/* Key Engineering Accomplishments */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-2">
                <Code2 className="w-4 h-4 text-emerald-500" />
                <span>Technical & Product Highlights</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className={`p-3.5 rounded-xl border space-y-1 ${
                  darkMode ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'
                }`}>
                  <span className="font-bold text-emerald-400 flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Socratic AI Reasoning</span>
                  </span>
                  <p className="text-slate-400 text-[11px]">
                    Prompts Gemini 3.6 Flash to deliver analogies, step-by-step hints, and embedded quizzes rather than passive answers.
                  </p>
                </div>

                <div className={`p-3.5 rounded-xl border space-y-1 ${
                  darkMode ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'
                }`}>
                  <span className="font-bold text-emerald-400 flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Interactive Chat Widget</span>
                  </span>
                  <p className="text-slate-400 text-[11px]">
                    Features text-to-speech, interactive quiz cards inside chat bubbles, and instant starter prompts.
                  </p>
                </div>

                <div className={`p-3.5 rounded-xl border space-y-1 ${
                  darkMode ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'
                }`}>
                  <span className="font-bold text-emerald-400 flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Dark / Light Mode</span>
                  </span>
                  <p className="text-slate-400 text-[11px]">
                    Fully responsive, accessible design system built with Tailwind CSS v4 and persistent theme state.
                  </p>
                </div>

                <div className={`p-3.5 rounded-xl border space-y-1 ${
                  darkMode ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'
                }`}>
                  <span className="font-bold text-emerald-400 flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Motion Animations</span>
                  </span>
                  <p className="text-slate-400 text-[11px]">
                    Fluid layout transitions, step tabs, modal drawers, and interactive micro-interactions.
                  </p>
                </div>
              </div>
            </div>

            {/* Why Jadebyte */}
            <div className={`p-4 rounded-2xl border space-y-2 ${
              darkMode ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}>
              <h4 className="font-bold text-xs flex items-center space-x-1.5">
                <BrainCircuit className="w-4 h-4 text-emerald-500" />
                <span>Why I Want to Join Jadebyte</span>
              </h4>
              <p className="text-xs leading-relaxed">
                Jadebyte is tackling one of the most transformative problems in education: turning passive learning into active, personalized AI-guided mastery. I would love to contribute to Jadebyte’s AI learning tooling during this internship!
              </p>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onNavigateToChat();
                }}
                className="w-full py-3.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-500/20 flex items-center justify-center space-x-2"
              >
                <MessageSquareText className="w-4 h-4" />
                <span>Try Live AI Chat Demo</span>
              </button>

              <button
                onClick={onClose}
                className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs border transition-all ${
                  darkMode ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700' : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
                }`}
              >
                Explore Showcase Landing Page
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
