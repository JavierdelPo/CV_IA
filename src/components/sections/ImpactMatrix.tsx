import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Container } from '../common/Container';
import { Layers, ArrowRight, RotateCcw } from 'lucide-react';

interface MatrixMapping {
  skill: string;
  roleId: string;
  context: string;
}

const matrixMappings: MatrixMapping[] = [
  { skill: 'Microsoft Power BI', roleId: 'data-seed', context: 'Paneles de control y modelado analítico de métricas de negocio.' },
  { skill: 'Microsoft Excel', roleId: 'data-seed', context: 'Validación de datos, tablas dinámicas y conciliación numérica.' },
  { skill: 'Microsoft Excel', roleId: 'executive-forum', context: 'Seguimiento de calendarios de eventos, hoteles y listas de asistentes.' },
  { skill: 'Microsoft PowerPoint', roleId: 'executive-forum', context: 'Presentaciones ejecutivas de resúmenes de ponencias y eventos.' },
  { skill: 'Gestión de Redes Sociales', roleId: 'executive-forum', context: 'Convocatorias previas y resúmenes con fotografía posterior.' },
  { skill: 'Negociación y Acuerdos', roleId: 'executive-forum', context: 'Cierre de acuerdos comerciales con hoteles y sedes.' },
  { skill: 'Claude & ChatGPT', roleId: 'data-seed', context: 'Aceleración de análisis, soporte en documentación y fórmulas.' },
  { skill: 'Liderazgo y Gestión de Grupos', roleId: 'monitor', context: 'Dirección de campamentos juveniles y torneos deportivos internacionales.' },
  { skill: 'Pedagogía y Comunicación', roleId: 'profesor', context: 'Transmisión personalizada de conceptos a alumnos universitarios y de ESO.' },
];

export const ImpactMatrix: React.FC = () => {
  const { content } = useLanguage();
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [activeRole, setActiveRole] = useState<string | null>(null);

  const skillsList = Array.from(new Set(matrixMappings.map((m) => m.skill)));
  const roles = content.experience.roles;

  const handleSelectSkill = (skill: string) => {
    if (activeSkill === skill) {
      setActiveSkill(null);
    } else {
      setActiveSkill(skill);
      setActiveRole(null);
    }
  };

  const handleSelectRole = (roleId: string) => {
    if (activeRole === roleId) {
      setActiveRole(null);
    } else {
      setActiveRole(roleId);
      setActiveSkill(null);
    }
  };

  const resetSelection = () => {
    setActiveSkill(null);
    setActiveRole(null);
  };

  // Determine active highlights
  const highlightedRoleIds = activeSkill
    ? matrixMappings.filter((m) => m.skill === activeSkill).map((m) => m.roleId)
    : [];

  const highlightedSkills = activeRole
    ? matrixMappings.filter((m) => m.roleId === activeRole).map((m) => m.skill)
    : [];

  const activeEvidence = matrixMappings.filter((m) => {
    if (activeSkill && m.skill === activeSkill) return true;
    if (activeRole && m.roleId === activeRole) return true;
    return false;
  });

  return (
    <section id="matrix" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ochre-600 mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>{content.matrix.title}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
              {content.matrix.subtitle}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {content.matrix.hint}
            </p>
          </div>

          {(activeSkill || activeRole) && (
            <button
              onClick={resetSelection}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors self-start md:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {content.matrix.viewAll}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Skills Column */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Habilidades y Herramientas
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillsList.map((skill) => {
                const isSelected = activeSkill === skill;
                const isHighlighted = highlightedSkills.includes(skill);

                return (
                  <button
                    key={skill}
                    onClick={() => handleSelectSkill(skill)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 ${
                      isSelected
                        ? 'bg-navy-900 text-white border-navy-900 shadow-sm ring-1 ring-navy-900'
                        : isHighlighted
                        ? 'bg-ochre-50 border-ochre-500 text-ochre-800 font-semibold shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Roles Column */}
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Experiencias y Contextos Reales
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {roles.map((role) => {
                const isSelected = activeRole === role.id;
                const isHighlighted = highlightedRoleIds.includes(role.id);

                return (
                  <button
                    key={role.id}
                    onClick={() => handleSelectRole(role.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 ${
                      isSelected
                        ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                        : isHighlighted
                        ? 'bg-ochre-50 border-ochre-500 ring-1 ring-ochre-500'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <p className={`text-sm font-semibold mb-1 ${isSelected ? 'text-white' : isHighlighted ? 'text-ochre-900' : 'text-slate-800'}`}>
                      {role.role}
                    </p>
                    <p className={`text-xs ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      {role.company}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Proof Panel */}
        {activeEvidence.length > 0 && (
          <div className="mt-8 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 animate-fade-in">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Aplicación concreta en la práctica:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeEvidence.map((ev, idx) => (
                <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200 text-xs text-slate-700 flex items-start gap-2 shadow-xs">
                  <ArrowRight className="w-3.5 h-3.5 text-ochre-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-navy-900 mr-1.5">{ev.skill}:</span>
                    <span>{ev.context}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};
