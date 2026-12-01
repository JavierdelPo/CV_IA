import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { FileText, ArrowRight, MapPin, Briefcase } from 'lucide-react';

export const Hero: React.FC = () => {
  const { content } = useLanguage();

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-gradient-to-b from-white to-slate-50 border-b border-slate-200">
      <Container>
        <div className="max-w-3xl">
          {/* Status badge */}
          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-2xl sm:rounded-full bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <Briefcase className="w-3.5 h-3.5 text-slate-500" />
            <span>{content.hero.role} @ {content.hero.company}</span>
            <span className="text-slate-300">|</span>
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            <span>{content.hero.location}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy-900 leading-[1.15] mb-6">
            {content.hero.name}
          </h1>

          <p className="text-xl sm:text-2xl text-slate-700 font-medium leading-relaxed mb-4">
            {content.hero.headline}
          </p>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl">
            {content.hero.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#contact">
              <Button variant="primary" size="lg">
                <span>{content.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </a>
            <a href={`${import.meta.env.BASE_URL}cv.pdf`} download="CV_Javier_del_Pozo_Zapirain.pdf">
              <Button variant="outline" size="lg">
                <FileText className="w-4 h-4 mr-1 text-ochre-600" />
                <span>{content.hero.downloadCv}</span>
              </Button>
            </a>
            <a href="#experience">
              <Button variant="ghost" size="lg">
                <span>{content.hero.ctaSecondary}</span>
              </Button>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
