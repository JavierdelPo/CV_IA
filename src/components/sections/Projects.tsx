import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Container } from '../common/Container';
import { Modal } from '../common/Modal';
import { ExternalLink, CheckCircle, Tag, Eye } from 'lucide-react';

export const Projects: React.FC = () => {
  const { content } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'all' | 'data' | 'operations' | 'academic'>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const filteredProjects = content.projects.items.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const selectedProject = content.projects.items.find((p) => p.id === selectedProjectId);

  const filters = [
    { key: 'all' as const, label: content.projects.filters.all },
    { key: 'data' as const, label: content.projects.filters.data },
    { key: 'operations' as const, label: content.projects.filters.operations },
    { key: 'academic' as const, label: content.projects.filters.academic },
  ];

  return (
    <section id="projects" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ochre-600 mb-2">
              {content.projects.title}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
              {content.projects.subtitle}
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtro de proyectos">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                aria-pressed={activeFilter === f.key}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 ${
                  activeFilter === f.key
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                  <span className="uppercase tracking-wider flex items-center gap-1 text-ochre-600 font-semibold">
                    <Tag className="w-3 h-3" />
                    {project.category}
                  </span>
                  {project.repoUrl === 'TODO' ? (
                    <span className="text-slate-600 font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded">
                      Documentación interna
                    </span>
                  ) : (
                    <span className="text-navy-900 font-semibold">Público</span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-navy-900 group-hover:text-ochre-600 transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tools.map((tool, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100">
                <button
                  onClick={() => setSelectedProjectId(project.id)}
                  className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 px-3 rounded-lg bg-slate-50 hover:bg-navy-900 hover:text-white text-navy-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Ver detalles del proyecto</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Accessible Modal */}
        {selectedProject && (
          <Modal
            isOpen={Boolean(selectedProject)}
            onClose={() => setSelectedProjectId(null)}
            title={selectedProject.title}
          >
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  {content.projects.modal.overview}
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedProject.fullDescription}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  {content.projects.modal.responsibilities}
                </h4>
                <ul className="space-y-2">
                  {selectedProject.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-normal">
                      <CheckCircle className="w-4 h-4 text-ochre-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  {content.projects.modal.tools}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tools.map((tool, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-md bg-ochre-50 border border-ochre-200 text-ochre-800 font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  {selectedProject.repoUrl === 'TODO'
                    ? 'Enlace a repositorio/informe: TODO (pendiente de URL pública)'
                    : 'Enlace disponible'}
                </span>
                {selectedProject.repoUrl !== 'TODO' && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-ochre-600"
                  >
                    <span>{content.projects.modal.repoLink}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </Modal>
        )}
      </Container>
    </section>
  );
};
