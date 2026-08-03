import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Zap, Play, CheckCircle2, Bot, BrainCircuit, GraduationCap, Flame } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
  onSelectPrompt: (prompt: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ darkMode, onSelectPrompt }) => {
  const [activeTab, setActiveTab] = useState<'mindmap' | 'quiz' | 'socratic'>('socratic');

  const samplePrompts = [
    { label: '⚛️ React Hooks & State', prompt: 'Explain React Hooks & useState with a simple real-world analogy.' },
    { label: '🤖 Machine Learning 101', prompt: 'Generate a 5-minute crash study plan for Machine Learning.' },
    { label: '🌌 Quantum Entanglement', prompt: 'Explain Quantum Entanglement simply with a quick quiz.' },
    { label: '📐 Calculus Limits', prompt: 'Summarize Calculus Limits intuitively step by step.' },
  ];

  const scrollToChat = (promptText?: string) => {
    if (promptText) {
      onSelectPrompt(promptText);
    }
    const chatElement = document.getElementById('ai-chat');
    if (chatElement) {
      chatElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-28 pb-20 md:pt-36 md:pb-32 overflow-hidden">
      
      {/* Subtle Background Glow Spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-emerald-500/15 via-teal-500/10 to-cyan-500/0 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-12 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Action Buttons */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Top Internship Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <Sparkles className="w-3.5 h-3.5" />
              <span>Built for Jadebyte AI Internship Showcase 🚀</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Learn Anything{' '}
                <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 bg-clip-text text-transparent underline decoration-emerald-500/40 decoration-wavy">
                  10x Faster
                </span>{' '}
                with AI Tutor
              </h1>

              <p className={`text-lg sm:text-xl font-normal max-w-2xl leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                Jadebyte’s intelligent learning platform transforms dense textbooks, lectures, and code into interactive Socratic tutoring, real-time mindmaps, and active recall quizzes.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => scrollToChat()}
                className="flex items-center space-x-3 px-7 py-4 rounded-2xl font-bold text-base text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 shadow-xl shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Zap className="w-5 h-5 text-amber-300 fill-amber-300" />
                <span>Try AI Chat Free</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="#how-it-works"
                className={`flex items-center space-x-2 px-6 py-4 rounded-2xl font-semibold text-base transition-all border ${
                  darkMode
                    ? 'bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-800 hover:border-slate-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-sm'
                }`}
              >
                <Play className="w-4 h-4 text-emerald-500 fill-emerald-500/20" />
                <span>How It Works</span>
              </a>
            </motion.div>

            {/* Quick Starter Prompts Chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="pt-2 space-y-3"
            >
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>Popular AI Prompts (Click to Test Live):</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {samplePrompts.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => scrollToChat(item.prompt)}
                    className={`text-xs font-medium px-3.5 py-2 rounded-xl transition-all border flex items-center space-x-1.5 ${
                      darkMode
                        ? 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-emerald-500/20 hover:border-emerald-500/40 hover:text-emerald-300'
                        : 'bg-slate-100/80 border-slate-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Trust Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-200/60 dark:border-slate-800/80"
            >
              <div>
                <div className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>10x</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Faster Learning Speed</div>
              </div>
              <div>
                <div className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>98.4%</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Exam Retention Rate</div>
              </div>
              <div>
                <div className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Socratic</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Guided Hint Engine</div>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Dynamic Interactive AI Visual Mockup */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className={`rounded-3xl p-6 border shadow-2xl relative transition-all ${
                darkMode
                  ? 'bg-slate-900/90 border-slate-800 shadow-emerald-950/40'
                  : 'bg-white/95 border-slate-200 shadow-slate-300/50'
              }`}
            >
              {/* Header inside mockup */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 font-bold">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Jadebyte AI Engine
                    </h3>
                    <p className="text-[11px] text-emerald-500 flex items-center space-x-1 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span>Socratic Mode Active</span>
                    </p>
                  </div>
                </div>

                {/* Simulated Mode Selector */}
                <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px]">
                  <button
                    onClick={() => setActiveTab('socratic')}
                    className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                      activeTab === 'socratic'
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    Tutor
                  </button>
                  <button
                    onClick={() => setActiveTab('mindmap')}
                    className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                      activeTab === 'mindmap'
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    Mindmap
                  </button>
                  <button
                    onClick={() => setActiveTab('quiz')}
                    className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                      activeTab === 'quiz'
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    Quiz
                  </button>
                </div>
              </div>

              {/* Dynamic Simulated Preview Body */}
              <div className="py-5 space-y-4 min-h-[280px]">
                {activeTab === 'socratic' && (
                  <motion.div
                    key="socratic"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3"
                  >
                    {/* User Prompt */}
                    <div className="flex justify-end">
                      <div className="max-w-[85%] px-4 py-2.5 rounded-2xl bg-emerald-600 text-white text-xs font-medium rounded-tr-none shadow-sm">
                        "Can you explain how backpropagation works without dense math?"
                      </div>
                    </div>

                    {/* AI Response Card */}
                    <div className="flex justify-start space-x-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0 text-xs font-bold">
                        J
                      </div>
                      <div className={`max-w-[90%] p-4 rounded-2xl text-xs space-y-2 rounded-tl-none border ${
                        darkMode ? 'bg-slate-800/90 border-slate-700/80 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}>
                        <div className="font-semibold text-emerald-500 flex items-center space-x-1">
                          <BrainCircuit className="w-3.5 h-3.5" />
                          <span>Jadebyte Analogy: The Archery Game</span>
                        </div>
                        <p className="leading-relaxed">
                          Imagine shooting an arrow at a target. You miss 5 inches to the left (your **error**).
                        </p>
                        <p className="leading-relaxed">
                          **Backpropagation** is looking at that error and tracing back through your stance, arm angle, and bow tension to adjust each part slightly so your next shot hits the bullseye!
                        </p>
                        
                        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-medium">
                          💡 <b>Socratic Question:</b> What happens to the weight adjustment if your miss distance (error) is zero?
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'mindmap' && (
                  <motion.div
                    key="mindmap"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3"
                  >
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <BrainCircuit className="w-4 h-4 text-emerald-500" />
                      <span>Auto-Generated Mindmap: AI Neural Nets</span>
                    </div>

                    <div className={`p-4 rounded-2xl border space-y-3 text-xs ${
                      darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}>
                      <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-center border border-emerald-500/30">
                        🧠 Artificial Neural Network
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="p-2 rounded-lg bg-slate-700/50 text-slate-200 border border-slate-600/50">
                          1. Input Layer
                          <div className="text-[10px] text-slate-400 mt-1">Features / Pixels</div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-700/50 text-slate-200 border border-slate-600/50">
                          2. Hidden Layers
                          <div className="text-[10px] text-slate-400 mt-1">Weights & Biases</div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-700/50 text-slate-200 border border-slate-600/50">
                          3. Output Layer
                          <div className="text-[10px] text-slate-400 mt-1">Prediction</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'quiz' && (
                  <motion.div
                    key="quiz"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3"
                  >
                    <div className={`p-4 rounded-2xl border text-xs space-y-3 ${
                      darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-emerald-500 flex items-center space-x-1">
                          <GraduationCap className="w-4 h-4" />
                          <span>Active Recall Check #3</span>
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-semibold">
                          Spaced Repetition
                        </span>
                      </div>
                      <p className="font-medium text-slate-900 dark:text-white">
                        Which component calculates the difference between predicted output and actual target?
                      </p>
                      <div className="space-y-1.5">
                        <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 font-semibold flex items-center justify-between">
                          <span>A. Loss Function</span>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div className="p-2 rounded-xl bg-slate-700/30 text-slate-400 border border-transparent">
                          B. Activation Function
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Bottom Interactive Trigger to jump to full widget */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Powered by Gemini 3.6 & Jadebyte</span>
                </span>
                <button
                  onClick={() => scrollToChat()}
                  className="text-xs font-bold text-emerald-500 hover:text-emerald-400 flex items-center space-x-1 transition-all"
                >
                  <span>Open Full Interactive Chat</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
