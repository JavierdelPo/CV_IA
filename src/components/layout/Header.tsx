import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Container } from '../common/Container';
import { LanguageToggle } from '../common/LanguageToggle';
import { FileText, Menu, X, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenAi: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAi }) => {
  const { content } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: content.nav.about },
    { href: '#experience', label: content.nav.experience },
    { href: '#matrix', label: content.nav.matrix },
    { href: '#projects', label: content.nav.projects },
    { href: '#skills', label: content.nav.skills },
    { href: '#education', label: content.nav.education },
    { href: '#contact', label: content.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 transition-colors">
      <Container className="flex items-center justify-between h-16">
        <a
          href="#"
          className="text-sm sm:text-base font-bold text-navy-900 tracking-tight hover:text-ochre-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 rounded shrink-0"
        >
          Javier del Pozo
          <span className="text-ochre-600 font-normal ml-1 hidden sm:inline">· Data Analyst</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-navy-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 rounded px-1 py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenAi}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-ochre-50 text-ochre-700 border border-ochre-200 hover:bg-ochre-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600"
          >
            <Sparkles className="w-3.5 h-3.5 text-ochre-600" />
            {content.nav.askAi}
          </button>
          <LanguageToggle />
          <a
            href={`${import.meta.env.BASE_URL}cv.pdf`}
            download="CV_Javier_del_Pozo_Zapirain.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-navy-900 text-white hover:bg-navy-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600"
          >
            <FileText className="w-3.5 h-3.5" />
            {content.nav.cvButton}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
          <LanguageToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="p-1.5 sm:p-2 rounded-lg text-slate-600 hover:text-navy-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 py-6 space-y-4 shadow-lg animate-fade-in">
          <nav className="flex flex-col space-y-3" aria-label="Navegación móvil">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-700 hover:text-navy-900 px-2 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAi();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-ochre-50 text-ochre-700 border border-ochre-200"
            >
              <Sparkles className="w-4 h-4 text-ochre-600" />
              {content.nav.askAi}
            </button>
            <a
              href={`${import.meta.env.BASE_URL}cv.pdf`}
              download="CV_Javier_del_Pozo_Zapirain.pdf"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-navy-900 text-white"
            >
              <FileText className="w-4 h-4" />
              {content.nav.cvButton}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
