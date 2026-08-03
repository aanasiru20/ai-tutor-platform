import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { InteractiveChatWidget } from './components/InteractiveChatWidget';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { InternshipShowcaseModal } from './components/InternshipShowcaseModal';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('jadebyte_dark_mode');
    if (saved !== null) return JSON.parse(saved);
    return true; // Default to sleek dark mode for AI Studio aesthetic
  });

  const [selectedPrompt, setSelectedPrompt] = useState<string>('');
  const [isShowcaseOpen, setIsShowcaseOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('jadebyte_dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSelectPrompt = (promptText: string) => {
    setSelectedPrompt(promptText);
  };

  const scrollToChat = () => {
    const el = document.getElementById('ai-chat');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans antialiased selection:bg-emerald-500 selection:text-white ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
    }`}>
      
      {/* Sticky Navigation Header */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenShowcase={() => setIsShowcaseOpen(true)}
      />

      {/* Main Landing Page Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          darkMode={darkMode}
          onSelectPrompt={handleSelectPrompt}
        />

        {/* 2. Interactive "Try AI Chat" Widget Section */}
        <InteractiveChatWidget
          darkMode={darkMode}
          selectedPrompt={selectedPrompt}
          onClearSelectedPrompt={() => setSelectedPrompt('')}
        />

        {/* 3. How It Works Section */}
        <HowItWorks
          darkMode={darkMode}
        />

        {/* 4. Features Section */}
        <Features
          darkMode={darkMode}
          onTryChatWithPrompt={(prompt) => {
            handleSelectPrompt(prompt);
            scrollToChat();
          }}
        />

        {/* 5. Pricing Section */}
        <Pricing
          darkMode={darkMode}
          onSelectPlan={(planName) => {
            handleSelectPrompt(`I am interested in the ${planName} plan. Can you give me a summary of how it works?`);
            scrollToChat();
          }}
        />

        {/* 6. Testimonials Section */}
        <Testimonials
          darkMode={darkMode}
        />

        {/* 7. Call To Action Banner */}
        <CTA
          darkMode={darkMode}
          onLaunchTopic={(topic) => {
            handleSelectPrompt(`Explain ${topic} 10x faster with a Socratic analogy.`);
            scrollToChat();
          }}
        />
      </main>

      {/* Footer */}
      <Footer
        darkMode={darkMode}
        onOpenShowcase={() => setIsShowcaseOpen(true)}
      />

      {/* Internship Application Showcase Modal */}
      <InternshipShowcaseModal
        isOpen={isShowcaseOpen}
        onClose={() => setIsShowcaseOpen(false)}
        onNavigateToChat={() => {
          setIsShowcaseOpen(false);
          scrollToChat();
        }}
        darkMode={darkMode}
      />

    </div>
  );
}
