import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Container } from '../common/Container';
import { Calendar, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';

export const Experience: React.FC = () => {
  const { content } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(content.experience.roles[0].id);

  const selectedRole = content.experience.roles.find((r) => r.id === selectedId) || content.experience.roles[0];

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (index + 1) % content.experience.roles.length;
      setSelectedId(content.experience.roles[nextIndex].id);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (index - 1 + content.experience.roles.length) % content.experience.roles.length;
      setSelectedId(content.experience.roles[prevIndex].id);
    }
  };

  return (
    <section id="experience" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
      <Container>
        <div className="mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-ochre-600 mb-2">
            {content.experience.title}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
            {content.experience.subtitle}
          </h2>
        </div>

        {/* Desktop interactive timeline + detail panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Roles selector */}
          <div
            role="tablist"
            aria-label="Experiencia profesional"
            className="lg:col-span-5 flex flex-col space-y-2"
          >
            {content.experience.roles.map((role, idx) => {
              const isSelected = role.id === selectedId;
              return (
                <button
                  key={role.id}
                  id={`tab-${role.id}`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${role.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedId(role.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`text-left p-4 rounded-xl border transition-all duration-150 flex items-center justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 ${
                    isSelected
                      ? 'bg-white border-navy-900 shadow-md ring-1 ring-navy-900'
                      : 'bg-white/60 border-slate-200 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-1">
                    <p className={`font-semibold text-sm sm:text-base ${isSelected ? 'text-navy-900' : 'text-slate-800'}`}>
                      {role.role}
                    </p>
                    <p className="text-xs font-medium text-slate-500">
                      {role.company} · {role.period}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 transition-transform duration-150 ${
                      isSelected ? 'text-ochre-600 translate-x-1' : 'text-slate-300 group-hover:text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Detail Panel */}
          <div
            id={`panel-${selectedRole.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${selectedRole.id}`}
            className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div className="border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="text-xl font-bold text-navy-900">
                  {selectedRole.role}
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                  {selectedRole.company}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-ochre-600" />
                  {selectedRole.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-ochre-600" />
                  {selectedRole.location}
                </span>
              </div>
            </div>

            {selectedRole.description && (
              <p className="text-sm font-medium text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
                {selectedRole.description}
              </p>
            )}

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Actividades y responsabilidades contrastadas:
              </h4>
              <ul className="space-y-2.5">
                {selectedRole.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-normal">
                    <CheckCircle2 className="w-4 h-4 text-ochre-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedRole.skills && selectedRole.skills.length > 0 && (
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-500 mr-1">Herramientas / Área:</span>
                {selectedRole.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-2 py-0.5 rounded bg-ochre-50 text-ochre-700 border border-ochre-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};
