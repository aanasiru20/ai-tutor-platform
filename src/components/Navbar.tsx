import React, { useState, useEffect } from 'react';
import { Sun, Moon, Sparkles, MessageSquareText, Award, Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenShowcase: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode, onOpenShowcase }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-xl'
            : 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Branding */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 p-0.5 shadow-md shadow-emerald-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className={`font-bold text-xl tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Jadebyte <span className="text-emerald-500">AI</span>
                </span>
                <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  Tutor v3.5
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 -mt-1 hidden sm:block">
                Learn 10x Faster with AI
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('how-it-works')}
              className={`text-sm font-medium transition-colors hover:text-emerald-500 ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('features')}
              className={`text-sm font-medium transition-colors hover:text-emerald-500 ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('ai-chat')}
              className={`text-sm font-medium transition-colors hover:text-emerald-500 flex items-center space-x-1.5 ${
                darkMode ? 'text-emerald-400 font-semibold' : 'text-emerald-600 font-semibold'
              }`}
            >
              <MessageSquareText className="w-4 h-4" />
              <span>Try AI Chat</span>
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className={`text-sm font-medium transition-colors hover:text-emerald-500 ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className={`text-sm font-medium transition-colors hover:text-emerald-500 ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Testimonials
            </button>
          </nav>

          {/* Action Buttons & Dark Mode */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl transition-all duration-200 border ${
                darkMode
                  ? 'bg-slate-800 text-amber-400 border-slate-700 hover:bg-slate-700'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>

            {/* Jadebyte Internship Showcase Badge */}
            <button
              onClick={onOpenShowcase}
              className="flex items-center space-x-2 text-xs font-semibold px-3 py-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all"
            >
              <Award className="w-4 h-4 text-emerald-500" />
              <span>Jadebyte Showcase</span>
            </button>

            {/* Launch CTA */}
            <button
              onClick={() => scrollToSection('ai-chat')}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl font-medium text-sm text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-500/20 transition-all transform active:scale-95"
            >
              <span>Launch Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-3 md:hidden">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg border ${
                darkMode ? 'bg-slate-800 text-amber-400 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={`md:hidden border-b px-4 pt-3 pb-6 space-y-3 ${
          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
        }`}>
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="block w-full text-left py-2 font-medium hover:text-emerald-500"
          >
            How It Works
          </button>
          <button
            onClick={() => scrollToSection('features')}
            className="block w-full text-left py-2 font-medium hover:text-emerald-500"
          >
            Features
          </button>
          <button
            onClick={() => scrollToSection('ai-chat')}
            className="block w-full text-left py-2 font-semibold text-emerald-500"
          >
            Try AI Chat Widget
          </button>
          <button
            onClick={() => scrollToSection('pricing')}
            className="block w-full text-left py-2 font-medium hover:text-emerald-500"
          >
            Pricing
          </button>
          <button
            onClick={() => scrollToSection('testimonials')}
            className="block w-full text-left py-2 font-medium hover:text-emerald-500"
          >
            Testimonials
          </button>
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenShowcase();
              }}
              className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-sm font-semibold"
            >
              <Award className="w-4 h-4" />
              <span>Why Jadebyte? (Showcase Notes)</span>
            </button>
            <button
              onClick={() => scrollToSection('ai-chat')}
              className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium shadow-md shadow-emerald-600/30"
            >
              Try AI Chat Demo Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
