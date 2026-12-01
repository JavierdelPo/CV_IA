import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Container } from '../common/Container';
import { GraduationCap, Heart, Calendar } from 'lucide-react';

export const Education: React.FC = () => {
  const { content } = useLanguage();

  return (
    <section id="education" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Academic Degrees */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ochre-600 mb-2">
                {content.education.title}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
                {content.education.subtitle}
              </h2>
            </div>

            <div className="space-y-4">
              {content.education.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex items-start gap-4"
                >
                  <div className="p-2.5 rounded-lg bg-navy-900/5 text-navy-900 shrink-0">
                    <GraduationCap className="w-5 h-5 text-ochre-600" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-navy-900">
                        {item.degree}
                      </h3>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-ochre-50 text-ochre-700 border border-ochre-200">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
                      {item.institution}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteering & Community */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Compromiso social
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-navy-900 tracking-tight">
                {content.education.volunteeringTitle}
              </h3>
            </div>

            <div className="space-y-4">
              {content.education.volunteering.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 p-5 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-ochre-600 shrink-0" />
                    <h4 className="text-sm font-bold text-navy-900">
                      {item.organization}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span>{item.role}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
