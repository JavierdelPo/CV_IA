import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Globe } from 'lucide-react';

export const LanguageToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      aria-label={`Cambiar idioma a ${language === 'es' ? 'Inglés' : 'Español'}`}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 ${className}`}
    >
      <Globe className="w-3.5 h-3.5 text-ochre-600" />
      <span className={language === 'es' ? 'font-bold text-navy-900' : 'text-slate-400'}>ES</span>
      <span className="text-slate-300">/</span>
      <span className={language === 'en' ? 'font-bold text-navy-900' : 'text-slate-400'}>EN</span>
    </button>
  );
};
