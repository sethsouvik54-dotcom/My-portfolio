import { ArrowUpRight, Eye, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'vision', label: 'Computer Vision' },
  { id: 'embedded', label: 'Embedded & Signal' },
  { id: 'web', label: 'Web Utility' },
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-base font-medium text-blue-600 dark:text-blue-400">
              02. Selected Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Engineering & Software Projects
            </h2>
            <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">
              Hands-on builds across computer vision, embedded hardware prototyping, and practical
              web utilities.
            </p>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg bg-slate-100 p-1 dark:border dark:border-slate-800 dark:bg-slate-900 lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-6 transition-colors duration-150 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700 dark:hover:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
                  <div>
                    <span className="font-medium text-blue-600 dark:text-blue-400">
                      {project.categoryLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mx-2 text-slate-300 dark:text-slate-600"
                    >
                      ·
                    </span>
                    <span>{project.status}</span>
                  </div>
                  <span className="font-mono text-slate-400 dark:text-slate-500 tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-slate-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <ul className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {project.tools.map((tool, toolIndex) => (
                    <li key={tool} className="inline-flex items-center gap-2">
                      <span>{tool}</span>
                      {toolIndex < project.tools.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="text-slate-300 dark:text-slate-600"
                        >
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <Eye className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                    <span>Project Details</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
                    >
                      <span>{project.liveLabel ?? 'Open Live Demo'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs dark:bg-black/75"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {selectedProject.categoryLabel}
                  <span
                    aria-hidden="true"
                    className="mx-2 text-slate-300 dark:text-slate-600"
                  >
                    ·
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {selectedProject.status}
                  </span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedProject.details}
            </p>

            <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
              <h4 className="text-sm font-semibold tracking-normal text-slate-900 dark:text-white">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2.5 text-base text-slate-600 dark:text-slate-300">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Tools: {selectedProject.tools.join(' · ')}
              </p>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <span>{selectedProject.liveLabel ?? 'Open Live Demo'}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
