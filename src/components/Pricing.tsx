import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, Zap, ShieldCheck, ArrowRight, Star } from 'lucide-react';
import { PricingPlan } from '../types';

interface PricingProps {
  darkMode: boolean;
  onSelectPlan: (planName: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ darkMode, onSelectPlan }) => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans: PricingPlan[] = [
    {
      id: 'scholar-free',
      name: 'Scholar Free',
      tagline: 'Ideal for trying out Jadebyte Socratic tutoring.',
      priceMonthly: 0,
      priceAnnual: 0,
      features: [
        '5 AI Tutor Sessions / day',
        'Basic Concept Breakdown',
        '3 Active Recall Quizzes / week',
        'Standard Response Speed',
        'Community Forum Access',
      ],
      ctaText: 'Start Free Scholar',
    },
    {
      id: 'pro-learner',
      name: 'Pro Learner',
      tagline: 'For students & interns aiming for top academic performance.',
      priceMonthly: 15,
      priceAnnual: 12,
      popular: true,
      badge: 'Most Popular',
      features: [
        'Unlimited AI Tutor Sessions',
        'Instant Mindmap & Knowledge Graphs',
        'Spaced Repetition Flashcard Engine',
        'Multimodal Voice & Photo Upload Mode',
        'Priority Gemini 3.6 Processing',
        'Code & Formula Live Sandbox',
        'Knowledge Gap Retention Analytics',
      ],
      ctaText: 'Get Pro Learner 10x',
    },
    {
      id: 'campus-team',
      name: 'Jadebyte Campus',
      tagline: 'For study groups, research labs, and university cohorts.',
      priceMonthly: 35,
      priceAnnual: 28,
      features: [
        'Everything in Pro Learner',
        'Shared Collaborative Study Groups',
        'Custom Course Syllabus Importer',
        'Cohort Progress & Analytics Dashboard',
        'Export to Anki & Notion',
        'Dedicated 1-on-1 Academic Support',
      ],
      ctaText: 'Join Campus Team',
    },
  ];

  return (
    <section id="pricing" className={`py-24 relative ${
      darkMode ? 'bg-slate-950/80' : 'bg-slate-50/80'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Simple Transparent Pricing</span>
          </div>

          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Invest in <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">10x Speed Learning</span>
          </h2>

          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Start free and upgrade anytime as your study goals grow.
          </p>

          {/* Monthly / Annual Billing Toggle */}
          <div className="pt-4 flex items-center justify-center">
            <div className={`p-1.5 rounded-2xl border flex items-center space-x-2 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                  !isAnnual
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                  isAnnual
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <span>Annual Billing</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-extrabold">
                  SAVE 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const price = isAnnual ? plan.priceAnnual : plan.priceMonthly;

            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -6 }}
                className={`p-8 rounded-3xl border relative transition-all duration-300 flex flex-col justify-between ${
                  plan.popular
                    ? darkMode
                      ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-emerald-500 shadow-2xl shadow-emerald-950/50'
                      : 'bg-white border-emerald-500 shadow-xl shadow-emerald-500/10'
                    : darkMode
                    ? 'bg-slate-900/80 border-slate-800'
                    : 'bg-white/90 border-slate-200'
                }`}
              >
                {/* Popular Ribbon */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-xs shadow-md shadow-emerald-500/30 flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 fill-slate-950" />
                    <span>{plan.badge}</span>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {plan.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 min-h-[32px]">
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="flex items-baseline space-x-2">
                    <span className={`text-4xl sm:text-5xl font-black ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      ${price}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      / month {isAnnual && price > 0 ? '(billed annually)' : ''}
                    </span>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">
                      What's Included:
                    </span>
                    <ul className="space-y-2.5">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start space-x-2.5 text-xs">
                          <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" />
                          </div>
                          <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8">
                  <button
                    onClick={() => onSelectPlan(plan.name)}
                    className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all flex items-center justify-center space-x-2 shadow-md ${
                      plan.popular
                        ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-slate-950 hover:from-emerald-400 hover:to-cyan-400 shadow-emerald-500/20'
                        : darkMode
                        ? 'bg-slate-800 text-white border border-slate-700 hover:bg-slate-700'
                        : 'bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
