import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Container } from '../common/Container';
import { BarChart3, Wrench } from 'lucide-react';

export const Skills: React.FC = () => {
  const { content } = useLanguage();

  return (
    <section id="skills" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <Container>
        <div className="mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-ochre-600 mb-2">
            {content.skills.title}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
            {content.skills.subtitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.skills.categories.map((category, idx) => (
            <div
              key={idx}
              className="bg-slate-50 rounded-xl border border-slate-200 p-6 space-y-4"
            >
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                <BarChart3 className="w-4 h-4 text-ochre-600" />
                <h3 className="text-base font-bold text-navy-900">
                  {category.name}
                </h3>
              </div>

              <div className="space-y-3">
                {category.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="bg-white p-3.5 rounded-lg border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-bold text-sm text-slate-800 block">
                        {item.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        {item.context}
                      </span>
                    </div>

                    <span className="inline-flex items-center self-start sm:self-auto text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      <Wrench className="w-3 h-3 mr-1 text-slate-400" />
                      {item.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
