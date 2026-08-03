import React from 'react';
import { Sparkles, Heart, Award, Github, ExternalLink } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  onOpenShowcase: () => void;
}

export const Footer: React.FC<FooterProps> = ({ darkMode, onOpenShowcase }) => {
  return (
    <footer className={`border-t transition-colors ${
      darkMode ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 p-0.5">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
              <span className={`font-extrabold text-lg tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Jadebyte <span className="text-emerald-500">AI Tutor</span>
              </span>
            </div>

            <p className="text-xs max-w-md leading-relaxed">
              Jadebyte builds cutting-edge AI learning tools designed to help students, developers, and researchers master any subject 10x faster through Socratic reasoning and active recall.
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenShowcase}
                className="inline-flex items-center space-x-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all"
              >
                <Award className="w-3.5 h-3.5 text-emerald-500" />
                <span>Jadebyte Internship Application Notes</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Platform
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li><a href="#how-it-works" className="hover:text-emerald-500 transition-colors">How It Works</a></li>
              <li><a href="#features" className="hover:text-emerald-500 transition-colors">Jadebyte Features</a></li>
              <li><a href="#ai-chat" className="hover:text-emerald-500 text-emerald-500 font-bold">Try AI Chat Demo</a></li>
              <li><a href="#pricing" className="hover:text-emerald-500 transition-colors">Pricing & Plans</a></li>
              <li><a href="#testimonials" className="hover:text-emerald-500 transition-colors">Student Testimonials</a></li>
            </ul>
          </div>

          {/* Tech & Showcase Stack */}
          <div className="space-y-3">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Engineering Stack
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
              <li>• Gemini 3.6 Flash AI Engine</li>
              <li>• React 19 & TypeScript</li>
              <li>• Motion Animation Engine</li>
              <li>• Tailwind CSS v4</li>
              <li>• Socratic Reasoning Prompts</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <p className="flex items-center space-x-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for the <b>Jadebyte Internship Application</b></span>
          </p>

          <p>© {new Date().getFullYear()} Jadebyte AI Learning Platform. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};
