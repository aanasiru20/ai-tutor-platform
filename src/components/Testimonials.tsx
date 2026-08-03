import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Award, Sparkles, GraduationCap } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  darkMode: boolean;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ darkMode }) => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Alex Chen',
      role: 'CS Major & AI Intern',
      institution: 'Stanford University',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      quote: 'Jadebyte AI Tutor transformed how I prepare for exams. The Socratic hints don’t just give away code — they teach you how to think through algorithm memory complexity.',
      metric: 'Boosted DSA Score from C+ to A+',
      rating: 5,
    },
    {
      id: '2',
      name: 'Priya Sharma',
      role: 'ML Engineering Intern',
      institution: 'Jadebyte Research Cohort',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      quote: 'The instant mindmaps and active recall quizzes saved me over 15 hours a week when studying Transformer Attention mechanisms. It really is 10x faster!',
      metric: 'Mastered Transformers in 3 Days',
      rating: 5,
    },
    {
      id: '3',
      name: 'Marcus Vance',
      role: 'Self-Taught Full Stack Developer',
      institution: 'Tech Bootcamp Graduate',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      quote: 'As someone switching careers into software engineering, textbook explanations used to put me to sleep. Jadebyte’s real-world analogies made React Hooks click instantly.',
      metric: 'Landed Frontend Internship in 6 Weeks',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Learner Success Stories</span>
          </div>

          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Loved by <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">Students & Interns</span>
          </h2>

          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            See how Jadebyte AI tools empower learners across top computer science programs and engineering teams.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6 }}
              className={`p-8 rounded-3xl border relative transition-all duration-300 flex flex-col justify-between ${
                darkMode
                  ? 'bg-slate-900/90 border-slate-800 shadow-lg shadow-slate-950'
                  : 'bg-white border-slate-200/90 shadow-sm hover:shadow-xl'
              }`}
            >
              <div className="space-y-4">
                {/* Rating & Metric */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    {item.metric}
                  </span>
                </div>

                {/* Quote */}
                <p className={`text-xs sm:text-sm leading-relaxed italic ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  "{item.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 flex items-center space-x-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-11 h-11 rounded-2xl object-cover border-2 border-emerald-500/40"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {item.role} • {item.institution}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
