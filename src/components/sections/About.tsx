import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Container } from '../common/Container';
import { MapPin, Briefcase, Globe, Heart } from 'lucide-react';

export const About: React.FC = () => {
  const { content } = useLanguage();

  return (
    <section id="about" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ochre-600 mb-2">
                {content.about.title}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
                {content.about.subtitle}
              </h2>
            </div>

            <div className="space-y-4 text-slate-700 leading-relaxed text-base">
              {content.about.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-200">
              Datos clave
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-ochre-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-slate-500 text-xs">
                    {content.about.details.locationLabel}
                  </span>
                  <span className="text-slate-800 font-semibold">
                    {content.about.details.locationValue}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Briefcase className="w-4 h-4 text-ochre-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-slate-500 text-xs">
                    {content.about.details.statusLabel}
                  </span>
                  <span className="text-slate-800 font-semibold">
                    {content.about.details.statusValue}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="w-4 h-4 text-ochre-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-slate-500 text-xs">
                    {content.about.details.languagesLabel}
                  </span>
                  <span className="text-slate-800 font-semibold">
                    {content.about.details.languagesValue}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Heart className="w-4 h-4 text-ochre-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-slate-500 text-xs">
                    {content.about.details.interestsLabel}
                  </span>
                  <span className="text-slate-800 font-semibold">
                    {content.about.details.interestsValue}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
