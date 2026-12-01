import React, { useState, Suspense, lazy } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { ImpactMatrix } from './components/sections/ImpactMatrix';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';
import { Sparkles } from 'lucide-react';
import { useLanguage } from './hooks/useLanguage';

// Lazy load AI Chat Assistant for minimal initial bundle size (Constitution budget ≤ 150 KB)
const ChatAssistant = lazy(() =>
  import('./components/chat/ChatAssistant').then((module) => ({
    default: module.ChatAssistant,
  }))
);

export const App: React.FC = () => {
  const [isAiOpen, setIsAiOpen] = useState(false);
  const { content } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-ochre-100 selection:text-ochre-700">
      <Header onOpenAi={() => setIsAiOpen(true)} />

      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <ImpactMatrix />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />

      {/* Floating AI Button (Fixed bottom right) */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setIsAiOpen(true)}
          aria-label={content.aiAssistant.triggerButton}
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-navy-900 text-white shadow-xl hover:bg-navy-800 hover:shadow-2xl transition-all duration-200 border border-navy-700/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 focus-visible:ring-offset-2 active:scale-95"
        >
          <div className="p-1 rounded-full bg-ochre-600 text-white group-hover:scale-110 transition-transform">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold tracking-wide">
            {content.aiAssistant.triggerButton}
          </span>
        </button>
      </div>

      {/* Lazy-Loaded AI Chat Drawer */}
      {isAiOpen && (
        <Suspense fallback={null}>
          <ChatAssistant isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
        </Suspense>
      )}
    </div>
  );
};
