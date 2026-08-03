import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, BrainCircuit, MessageSquare, Award, CheckCircle2, FileText, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { HowItWorksStep } from '../types';

interface HowItWorksProps {
  darkMode: boolean;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ darkMode }) => {
  const [activeStep, setActiveStep] = useState(0);

  const steps: HowItWorksStep[] = [
    {
      number: '01',
      title: 'Upload or Choose Any Topic',
      subtitle: 'PDFs, Textbooks, Code Repos, or Questions',
      description: 'Feed Jadebyte AI any learning material — from dense medical textbooks and complex React codebases to quick prompts like "Explain Fourier Transforms".',
      iconName: 'upload',
      previewType: 'topic',
    },
    {
      number: '02',
      title: 'AI Generates Syllabus & Mindmaps',
      subtitle: 'Visual Knowledge Tree in Seconds',
      description: 'The Jadebyte engine breaks down your topic into a structured 5-part learning roadmap with visual concept nodes and dependency mapping.',
      iconName: 'syllabus',
      previewType: 'syllabus',
    },
    {
      number: '03',
      title: 'Socratic Dialogue & Analogies',
      subtitle: 'Never Just Answers — True Understanding',
      description: 'Instead of dry summaries, Jadebyte guides you through Socratic questioning, ELI5 analogies, interactive code sandboxes, and visual diagrams.',
      iconName: 'chat',
      previewType: 'chat',
    },
    {
      number: '04',
      title: 'Active Recall & Spaced Repetition',
      subtitle: 'Lock It Into Long-Term Memory',
      description: 'Test your retention with instant dynamic quizzes and flashcards powered by spaced-repetition cognitive science.',
      iconName: 'mastery',
      previewType: 'mastery',
    },
  ];

  return (
    <section id="how-it-works" className={`py-24 relative ${
      darkMode ? 'bg-slate-950/80' : 'bg-slate-50/80'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>The 10x Speed Learning Framework</span>
          </div>

          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            How <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">Jadebyte</span> Works
          </h2>

          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Four simple steps to transform passive reading into active, enjoyable mastery.
          </p>
        </div>

        {/* Steps Grid / Tabs Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Step Navigation List */}
          <div className="lg:col-span-5 space-y-4">
            {steps.map((step, index) => {
              const isActive = activeStep === index;
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(index)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                    isActive
                      ? darkMode
                        ? 'bg-slate-900 border-emerald-500/60 shadow-lg shadow-emerald-950/40'
                        : 'bg-white border-emerald-500 shadow-md shadow-emerald-500/10'
                      : darkMode
                      ? 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                      : 'bg-white/60 border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-10 h-10 rounded-xl font-black text-sm flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30'
                        : darkMode
                        ? 'bg-slate-800 text-slate-400'
                        : 'bg-slate-200 text-slate-600'
                    }`}>
                      {step.number}
                    </div>

                    <div className="space-y-1">
                      <h3 className={`font-bold text-base ${
                        isActive
                          ? 'text-emerald-500'
                          : darkMode
                          ? 'text-white'
                          : 'text-slate-900'
                      }`}>
                        {step.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {step.subtitle}
                      </p>
                      {isActive && (
                        <p className={`text-xs pt-1 leading-relaxed ${
                          darkMode ? 'text-slate-300' : 'text-slate-600'
                        }`}>
                          {step.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Visual Preview Graphic */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-xl relative min-h-[400px] flex flex-col justify-between ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 flex-1 flex flex-col justify-center"
                >
                  {activeStep === 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 text-emerald-500 font-bold text-sm">
                        <Upload className="w-5 h-5" />
                        <span>Step 01: Universal Knowledge Ingestion</span>
                      </div>

                      <div className={`p-6 rounded-2xl border border-dashed text-center space-y-4 ${
                        darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-300'
                      }`}>
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
                          <FileText className="w-6 h-6" />
                        </div>
                        <div>
                          <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            Drag & Drop Lecture Slides, Chapter PDFs, or Repos
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Supports PDF, EPUB, TXT, Code files, or direct YouTube links
                          </p>
                        </div>
                        <div className="flex justify-center space-x-2">
                          <span className="text-[11px] px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-medium">
                            Quantum_Computing_Ch4.pdf
                          </span>
                          <span className="text-[11px] px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 font-medium">
                            github.com/jadebyte/ai-core
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeStep === 1 && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 text-emerald-500 font-bold text-sm">
                        <BrainCircuit className="w-5 h-5" />
                        <span>Step 02: Dynamic Mindmap & Dependency Mapping</span>
                      </div>

                      <div className={`p-5 rounded-2xl border space-y-3 ${
                        darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
                      }`}>
                        <div className="p-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs text-center">
                          🎯 Topic Root: Machine Learning Foundations
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                          <div className="p-3 rounded-xl bg-slate-900/60 text-slate-200 border border-slate-700 space-y-1">
                            <span className="text-emerald-400 font-bold">1. Prerequisites</span>
                            <p className="text-[11px] text-slate-400">Vectors, Matrices, Derivatives</p>
                          </div>
                          <div className="p-3 rounded-xl bg-slate-900/60 text-slate-200 border border-slate-700 space-y-1">
                            <span className="text-emerald-400 font-bold">2. Supervised Learning</span>
                            <p className="text-[11px] text-slate-400">Linear Regression & Loss</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeStep === 2 && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 text-emerald-500 font-bold text-sm">
                        <MessageSquare className="w-5 h-5" />
                        <span>Step 03: Socratic Dialogue & Real-world Analogies</span>
                      </div>

                      <div className={`p-5 rounded-2xl border space-y-3 text-xs ${
                        darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
                      }`}>
                        <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          🤖 <b>Jadebyte Tutor:</b> "Think of a Neural Network layer like a committee. Each neuron gives a vote (weight) on the input signal."
                        </div>
                        <div className="p-3 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          💡 <b>Socratic Question:</b> "What happens if one committee member is consistently wrong?"
                        </div>
                      </div>
                    </div>
                  )}

                  {activeStep === 3 && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 text-emerald-500 font-bold text-sm">
                        <Award className="w-5 h-5" />
                        <span>Step 04: Spaced Repetition Mastery Check</span>
                      </div>

                      <div className={`p-5 rounded-2xl border space-y-3 ${
                        darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
                      }`}>
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-emerald-500">Mastery Heatmap Score: 94%</span>
                          <span className="text-slate-400">Streak: 12 Days 🔥</span>
                        </div>

                        <div className="w-full h-2.5 rounded-full bg-slate-700 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 w-[94%]" />
                        </div>

                        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Concept "Gradient Descent" successfully moved to Long-Term Retention Memory!</span>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Step Navigation Controls */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1))}
                  className="text-xs font-semibold text-slate-500 hover:text-emerald-500"
                >
                  ← Previous Step
                </button>

                <div className="flex space-x-1.5">
                  {steps.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveStep(i)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        activeStep === i ? 'bg-emerald-500 w-6' : 'bg-slate-400/40'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0))}
                  className="text-xs font-bold text-emerald-500 flex items-center space-x-1 hover:text-emerald-400"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
