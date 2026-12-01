import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Container } from '../common/Container';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const { content } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-6 text-sm">
        <div>
          <p className="text-slate-300 font-semibold text-base mb-1">
            Javier del Pozo Zapirain
          </p>
          <p className="text-slate-400 text-xs">
            {content.footer.designedFor} · © {new Date().getFullYear()} {content.footer.rights}
          </p>
        </div>

        <button
          onClick={scrollToTop}
          aria-label={content.footer.backToTop}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600"
        >
          <span>{content.footer.backToTop}</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </Container>
    </footer>
  );
};
