import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Sparkles, RefreshCw, Volume2, CheckCircle, XCircle, Brain, BookOpen, HelpCircle, Code, ChevronRight, Zap } from 'lucide-react';
import { ChatMessage } from '../types';

interface InteractiveChatWidgetProps {
  darkMode: boolean;
  selectedPrompt?: string;
  onClearSelectedPrompt?: () => void;
}

export const InteractiveChatWidget: React.FC<InteractiveChatWidgetProps> = ({
  darkMode,
  selectedPrompt,
  onClearSelectedPrompt,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: `### 👋 Hi there! I'm Jadebyte AI Tutor v3.5

I'm engineered to help you master complex subjects **10x faster** through Socratic guidance, instant analogies, interactive quizzes, and step-by-step breakdowns.

What subject are you tackling today? Try typing a prompt or pick one of the quick starters below!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedPrompt) {
      handleSendPrompt(selectedPrompt);
      if (onClearSelectedPrompt) onClearSelectedPrompt();
    }
  }, [selectedPrompt]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendPrompt = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend }),
      });

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.text || "I'm ready to help you learn this topic 10x faster!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        quiz: data.quiz || null,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      // Fallback
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: `### ⚛️ Concept Breakdown: "${textToSend}"\n\n1. **Core Principle:** Every complex topic is built from 3 basic elements.\n2. **10x Learning Shortcut:** Relate this to an everyday physical concept.\n3. **Active Practice:** Ask yourself why this step happens before moving forward!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOptionClick = (msgId: string, optIndex: number) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === msgId && msg.quiz) {
          return {
            ...msg,
            quiz: {
              ...msg.quiz,
              userAnswer: optIndex,
              isSubmitted: true,
            },
          };
        }
        return msg;
      })
    );
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        sender: 'ai',
        text: `### 🔄 Session Reset!

Ready for your next topic. What would you like to learn 10x faster right now?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const speakMessage = (msgId: string, text: string) => {
    if ('speechSynthesis' in window) {
      if (activeSpeechId === msgId) {
        window.speechSynthesis.cancel();
        setActiveSpeechId(null);
        return;
      }
      window.speechSynthesis.cancel();
      // Strip markdown hashes and code blocks for speech
      const cleanText = text.replace(/[#*`]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.0;
      utterance.onend = () => setActiveSpeechId(null);
      setActiveSpeechId(msgId);
      window.speechSynthesis.speak(utterance);
    }
  };

  const quickPills = [
    { label: '⚛️ React Hooks', prompt: 'Explain React Hooks & useState with a simple analogy.' },
    { label: '🤖 Machine Learning Plan', prompt: 'Generate a 5-minute study plan for Machine Learning.' },
    { label: '🌌 Quantum Physics', prompt: 'Explain Quantum Entanglement simply with a quiz.' },
    { label: '📐 Calculus Limits', prompt: 'Summarize Calculus Limits intuitively step by step.' },
  ];

  return (
    <section id="ai-chat" className="py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Live Showcase Widget</span>
          </div>

          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Try the <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">Jadebyte AI Tutor</span> Widget
          </h2>

          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Test the live Socratic reasoning engine. Type any subject or click a starter pill to receive 10x fast explanations, analogies, and dynamic active recall checks.
          </p>
        </div>

        {/* Chat Widget Container */}
        <div className={`rounded-3xl border shadow-2xl overflow-hidden transition-all duration-300 ${
          darkMode ? 'bg-slate-900/95 border-slate-800 shadow-emerald-950/20' : 'bg-white border-slate-200/90 shadow-slate-300/40'
        }`}>
          
          {/* Chat Widget Header Bar */}
          <div className={`px-6 py-4 border-b flex items-center justify-between ${
            darkMode ? 'bg-slate-800/80 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 p-0.5 shadow-md shadow-emerald-500/30">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                    <Bot className="w-5 h-5 text-emerald-400" />
                  </div>
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full animate-pulse" />
              </div>

              <div>
                <div className="flex items-center space-x-2">
                  <h3 className={`font-bold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Jadebyte Socratic AI Tutor
                  </h3>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-500 border border-emerald-500/30">
                    Live Demo
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-2">
                  <span>Powered by Gemini 3.6 Flash</span>
                  <span>•</span>
                  <span className="text-emerald-500 font-medium">10x Learning Acceleration</span>
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleResetChat}
                className={`p-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all border ${
                  darkMode
                    ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
                title="Reset Chat Session"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </div>

          {/* Quick Starter Pills Bar */}
          <div className={`px-6 py-3 border-b flex items-center space-x-2 overflow-x-auto no-scrollbar ${
            darkMode ? 'bg-slate-950/50 border-slate-800/80' : 'bg-slate-100/50 border-slate-200/80'
          }`}>
            <span className="text-xs font-semibold text-slate-400 whitespace-nowrap flex items-center space-x-1">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>Starters:</span>
            </span>
            {quickPills.map((pill, i) => (
              <button
                key={i}
                onClick={() => handleSendPrompt(pill.prompt)}
                disabled={isLoading}
                className={`text-xs font-medium px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border ${
                  darkMode
                    ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-emerald-500/20 hover:border-emerald-500/40 hover:text-emerald-300'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* Chat Messages Log */}
          <div className="p-6 space-y-6 max-h-[500px] min-h-[380px] overflow-y-auto">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex space-x-3 max-w-[90%] sm:max-w-[80%] ${
                    msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}>
                    
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gradient-to-tr from-emerald-500 to-teal-500 text-slate-950'
                    }`}>
                      {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-slate-950" />}
                    </div>

                    {/* Bubble Content */}
                    <div className="space-y-2">
                      <div className={`p-4 rounded-2xl text-sm leading-relaxed border shadow-sm ${
                        msg.sender === 'user'
                          ? 'bg-emerald-600 text-white border-emerald-500 rounded-tr-none'
                          : darkMode
                          ? 'bg-slate-800/90 border-slate-700/80 text-slate-200 rounded-tl-none'
                          : 'bg-slate-50 border-slate-200 text-slate-800 rounded-tl-none'
                      }`}>
                        
                        {/* Text formatting preview */}
                        <div className="whitespace-pre-wrap space-y-2 font-normal">
                          {msg.text.split('\n\n').map((paragraph, pIdx) => {
                            if (paragraph.startsWith('### ')) {
                              return (
                                <h4 key={pIdx} className="font-bold text-base text-emerald-400 pt-1 pb-0.5">
                                  {paragraph.replace('### ', '')}
                                </h4>
                              );
                            }
                            if (paragraph.startsWith('```')) {
                              const codeContent = paragraph.replace(/```[a-z]*/g, '').trim();
                              return (
                                <pre key={pIdx} className="p-3 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto border border-slate-800 my-2">
                                  <code>{codeContent}</code>
                                </pre>
                              );
                            }
                            return <p key={pIdx}>{paragraph}</p>;
                          })}
                        </div>

                        {/* Interactive Quiz embedded in AI message */}
                        {msg.quiz && (
                          <div className={`mt-4 p-4 rounded-xl border ${
                            darkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-white border-slate-200'
                          }`}>
                            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-500 mb-2">
                              <HelpCircle className="w-4 h-4" />
                              <span>Jadebyte Active Recall Challenge</span>
                            </div>

                            <p className="font-semibold text-xs mb-3 text-slate-900 dark:text-white">
                              {msg.quiz.question}
                            </p>

                            <div className="space-y-2">
                              {msg.quiz.options.map((opt, optIdx) => {
                                const isSelected = msg.quiz?.userAnswer === optIdx;
                                const isCorrect = optIdx === msg.quiz?.correctIndex;
                                const isSubmitted = msg.quiz?.isSubmitted;

                                let optionStyle = darkMode
                                  ? 'bg-slate-800 border-slate-700 text-slate-200 hover:border-emerald-500'
                                  : 'bg-slate-100 border-slate-200 text-slate-800 hover:border-emerald-500';

                                if (isSubmitted) {
                                  if (isCorrect) {
                                    optionStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-semibold';
                                  } else if (isSelected && !isCorrect) {
                                    optionStyle = 'bg-rose-500/20 border-rose-500 text-rose-400 font-semibold';
                                  }
                                }

                                return (
                                  <button
                                    key={optIdx}
                                    onClick={() => handleOptionClick(msg.id, optIdx)}
                                    disabled={isSubmitted}
                                    className={`w-full text-left p-2.5 rounded-xl text-xs border transition-all flex items-center justify-between ${optionStyle}`}
                                  >
                                    <span>{opt}</span>
                                    {isSubmitted && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                                    {isSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400" />}
                                  </button>
                                );
                              })}
                            </div>

                            {msg.quiz.isSubmitted && (
                              <div className="mt-3 text-xs font-medium text-emerald-400 flex items-center space-x-1">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>
                                  {msg.quiz.userAnswer === msg.quiz.correctIndex
                                    ? '🎯 Excellent active recall! Retention score updated.'
                                    : '💡 Good try! Review the analogy above to reinforce retention.'}
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                      </div>

                      {/* Footer actions for AI message (Timestamp & Read Aloud) */}
                      <div className="flex items-center space-x-3 text-[11px] text-slate-400 px-1">
                        <span>{msg.timestamp}</span>
                        {msg.sender === 'ai' && (
                          <button
                            onClick={() => speakMessage(msg.id, msg.text)}
                            className={`flex items-center space-x-1 transition-colors hover:text-emerald-400 ${
                              activeSpeechId === msg.id ? 'text-emerald-400 font-bold' : ''
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{activeSpeechId === msg.id ? 'Stop Audio' : 'Listen'}</span>
                          </button>
                        )}
                      </div>

                    </div>

                  </div>
                </motion.div>
              ))}

              {/* Loading Indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start space-x-3"
                >
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-slate-950 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className={`p-4 rounded-2xl text-xs rounded-tl-none border flex items-center space-x-3 ${
                    darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                  }`}>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span className="font-medium text-emerald-500">Jadebyte Socratic AI is thinking...</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={chatEndRef} />
          </div>

          {/* Input Controls Bar */}
          <div className={`p-4 border-t ${
            darkMode ? 'bg-slate-800/80 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendPrompt(input);
              }}
              className="flex items-center space-x-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Jadebyte AI Tutor anything (e.g., 'Explain Linear Algebra vector spaces')..."
                className={`flex-1 px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all ${
                  darkMode
                    ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500'
                    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                }`}
              />

              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="px-5 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-emerald-500/20 flex items-center space-x-2 transition-all"
              >
                <span>Send</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
