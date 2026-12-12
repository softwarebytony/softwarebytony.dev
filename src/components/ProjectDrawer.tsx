import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio';

interface ProjectDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ProjectDrawer({ project, onClose, onSelectProject }: ProjectDrawerProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const currentIndex = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex >= 0 ? PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject =
    currentIndex >= 0 ? PROJECTS[(currentIndex + 1) % PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0.96, transform: 'translateX(100%)' }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, transform: 'translateX(0%)' }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0.96, transform: 'translateX(100%)' }
            }
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-elevated)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-6 py-4">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--ink-muted)]">
                <span className="text-[var(--accent)]">{project.number}</span>
                <span>·</span>
                <span>{project.category}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture dossier"
                className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2
                    id="dossier-title"
                    className="text-3xl font-semibold tracking-tight text-[var(--ink)]"
                  >
                    {project.name}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">{project.role}</p>
                </div>

                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="pressable hover-arrow-shift inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-medium text-[var(--bg)]"
                  >
                    <span>Visit {project.urlLabel ?? 'live'}</span>
                    <ArrowUpRight className="arrow-icon h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {/* Clean Specification Strip */}
              <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                {project.specs.map((spec) => (
                  <div key={spec.label}>
                    <div className="text-[11px] text-[var(--ink-muted)]">{spec.label}</div>
                    <div className="mt-0.5 font-mono-tech text-sm font-medium text-[var(--ink)]">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Narrative Sections */}
              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="font-mono-tech text-[11px] text-[var(--ink-muted)] uppercase">
                    Overview
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                    {project.summary}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono-tech text-[11px] text-[var(--ink-muted)] uppercase">
                    Problem Space
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.challenge}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono-tech text-[11px] text-[var(--accent)] uppercase">
                    Architectural Decisions
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.architecture.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono-tech text-[11px] text-[var(--ink-muted)] uppercase">
                    Outcomes &amp; Impact
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.impact.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[var(--border)] pt-5">
                  <h3 className="font-mono-tech text-[11px] text-[var(--ink-muted)] uppercase">
                    Technology Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Prev/Next Switcher */}
            {prevProject && nextProject && (
              <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg)] px-6 py-3.5 text-xs">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="pressable inline-flex cursor-pointer items-center gap-2 font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{prevProject.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="pressable inline-flex cursor-pointer items-center gap-2 font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                >
                  <span>{nextProject.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
