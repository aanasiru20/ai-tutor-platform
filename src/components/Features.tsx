import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, BrainCircuit, Sparkles, Code, Mic, BarChart3, Check, ArrowRight, X, Layers, Flame } from 'lucide-react';
import { Feature } from '../types';

interface FeaturesProps {
  darkMode: boolean;
  onTryChatWithPrompt: (prompt: string) => void;
}

export const Features: React.FC<FeaturesProps> = ({ darkMode, onTryChatWithPrompt }) => {
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);

  const featuresList: Feature[] = [
    {
      id: 'socratic-tutor',
      title: 'Adaptive Socratic AI Tutor',
      description: 'Never just raw answers. Jadebyte guides you with intuitive analogies, step-by-step hints, and follow-up prompts.',
      category: 'Core AI Engine',
      icon: 'bot',
      badge: 'Jadebyte Patent-Pending',
      detailText: 'The Socratic AI model evaluates your understanding level in real-time. If you struggle with a concept like "Gradient Descent", it instantly pivots from heavy calculus equations to an intuitive physical analogy (e.g. walking down a foggy mountain).',
      sampleVisual: '🤖 Socratic Mode: "What happens when the learning rate is too large?"',
    },
    {
      id: 'mindmaps',
      title: 'Instant Mindmap & Knowledge Graphs',
      description: 'Automatically converts 100-page chapters into clean, interactive visual concept nodes and dependency trees.',
      category: 'Visual Learning',
      icon: 'brain',
      badge: 'Visual 10x',
      detailText: 'Visual learners retain 65% more information through concept trees. Jadebyte parses dense textbooks and outputs clickable nodes that let you drill down into sub-concepts effortlessly.',
      sampleVisual: '🧠 Knowledge Tree: Physics ➡️ Mechanics ➡️ Newton Laws ➡️ Inertia',
    },
    {
      id: 'flashcards',
      title: 'Spaced Repetition & Quiz Engine',
      description: 'Generates active-recall flashcards and dynamic 3-question quizzes aligned with SuperMemo-2 cognitive science.',
      category: 'Memory Science',
      icon: 'sparkles',
      badge: 'Ebbinghaus Certified',
      detailText: 'By scheduling active recall sessions right before your memory retention curve drops, Jadebyte guarantees 98%+ exam score retention in half the study time.',
      sampleVisual: '⚡ Active Recall Card: "What is the primary function of useEffect in React?"',
    },
    {
      id: 'code-sandbox',
      title: 'Code & Equation Sandbox',
      description: 'Executes live TypeScript, Python, and C++ code snippets alongside rendered LaTeX mathematical formulas.',
      category: 'STEM & Engineering',
      icon: 'code',
      badge: 'Live Execution',
      detailText: 'Run code examples directly in your study workspace. The AI inspects variable states and explains memory allocation, time complexity, and call stacks visually.',
      sampleVisual: '💻 Code Execution: PyTorch Tensor Matrix Multiplication',
    },
    {
      id: 'multimodal-voice',
      title: 'Multimodal Voice & Photo Tutor',
      description: 'Speak directly with your AI tutor during commutes or upload photos of handwritten chalkboards and math problems.',
      category: 'Voice & Vision',
      icon: 'mic',
      badge: 'Real-time Audio',
      detailText: 'Turn long commutes into active voice study sessions. Ask Jadebyte questions verbally and hear clear, conversational audio responses with zero lag.',
      sampleVisual: '🎙️ Voice Mode: "Jadebyte, test my knowledge on Organic Chemistry synthesis."',
    },
    {
      id: 'knowledge-analytics',
      title: 'Knowledge Gap Heatmap',
      description: 'Identifies exact weak spots across your course modules so you focus 100% of study time where it matters.',
      category: 'Analytics',
      icon: 'chart',
      badge: 'Smart Focus',
      detailText: 'Stop wasting hours re-reading topics you already know. The Jadebyte gap heatmap highlights weak topics in red and mastered topics in emerald green.',
      sampleVisual: '📊 Heatmap Analysis: Linear Algebra (95%) | Eigenvalues (42% - Focus Needed)',
    },
  ];

  const getIconComponent = (iconType: string) => {
    switch (iconType) {
      case 'bot': return <Bot className="w-6 h-6 text-emerald-500" />;
      case 'brain': return <BrainCircuit className="w-6 h-6 text-emerald-500" />;
      case 'sparkles': return <Sparkles className="w-6 h-6 text-emerald-500" />;
      case 'code': return <Code className="w-6 h-6 text-emerald-500" />;
      case 'mic': return <Mic className="w-6 h-6 text-emerald-500" />;
      case 'chart': return <BarChart3 className="w-6 h-6 text-emerald-500" />;
      default: return <Sparkles className="w-6 h-6 text-emerald-500" />;
    }
  };

  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Jadebyte AI Tooling Suite</span>
          </div>

          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Engineered for <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">10x Learning Acceleration</span>
          </h2>

          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Every feature is designed around cognitive science and active recall principles to help students learn faster with higher retention.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((feature) => (
            <motion.div
              key={feature.id}
              whileHover={{ y: -6 }}
              className={`p-7 rounded-3xl border transition-all duration-300 flex flex-col justify-between group cursor-pointer ${
                darkMode
                  ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500/50 shadow-lg shadow-slate-950'
                  : 'bg-white border-slate-200/90 hover:border-emerald-500/50 shadow-sm hover:shadow-xl hover:shadow-emerald-500/10'
              }`}
              onClick={() => setSelectedFeature(feature)}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all duration-300">
                    {getIconComponent(feature.icon)}
                  </div>

                  {feature.badge && (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      {feature.badge}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    {feature.category}
                  </span>
                  <h3 className={`text-xl font-bold transition-colors group-hover:text-emerald-500 ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {feature.title}
                  </h3>
                  <p className={`text-xs leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {feature.description}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-500 flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                  <span>Explore Feature</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>

                <span className="text-[10px] text-slate-400">Click for details</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Modal Drawer */}
        <AnimatePresence>
          {selectedFeature && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`w-full max-w-xl p-6 sm:p-8 rounded-3xl border shadow-2xl relative ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                <button
                  onClick={() => setSelectedFeature(null)}
                  className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-800/20 transition-all text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="space-y-5">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      {getIconComponent(selectedFeature.icon)}
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-emerald-500 uppercase tracking-wider">
                        {selectedFeature.category}
                      </span>
                      <h3 className="text-2xl font-bold">{selectedFeature.title}</h3>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedFeature.detailText}
                  </p>

                  <div className={`p-4 rounded-2xl border text-xs font-mono ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-emerald-400' : 'bg-slate-100 border-slate-200 text-emerald-700'
                  }`}>
                    {selectedFeature.sampleVisual}
                  </div>

                  <div className="pt-4 flex items-center justify-end space-x-3">
                    <button
                      onClick={() => {
                        const prompt = `Tell me more about ${selectedFeature.title} and give me an example.`;
                        setSelectedFeature(null);
                        onTryChatWithPrompt(prompt);
                      }}
                      className="w-full py-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-500/20 flex items-center justify-center space-x-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Test this Feature in AI Chat Widget</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
