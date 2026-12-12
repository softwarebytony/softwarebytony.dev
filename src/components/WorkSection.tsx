import { ArrowUpRight } from 'lucide-react';
import { ARCHIVE_SYSTEMS, PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import { ChalkaMiniDemo, FacilityManagerMiniDemo } from './VentureDemo';
import { Reveal } from './Reveal';

interface WorkSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const ventures = PROJECTS.filter((p) => p.featured);
  const engineeringWork = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="work" className="border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Selected Work</p>
              <h2 className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                Systems shipped in production.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
              Try the interactive previews below, or select any project to inspect its full
              architecture and outcomes.
            </p>
          </div>
        </Reveal>

        {/* Top Row: Two Flagship Axiom Labs Ventures (Chalka + Facility Manager) */}
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-xs font-medium text-[var(--ink-muted)]">
            Products &amp; Ventures · Axiom Labs
          </h3>
          <a
            href="https://axiomlabs.ng"
            target="_blank"
            rel="noreferrer"
            className="hover-arrow-shift inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] hover:text-[var(--accent)]"
          >
            <span>axiomlabs.ng</span>
            <ArrowUpRight className="arrow-icon h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ventures.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06} className="flex">
              <article
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${project.name} architecture dossier`}
                className="hover-lift hover-arrow-shift group flex w-full cursor-pointer flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-tech text-[11px] text-[var(--accent)]">
                      {project.number} · {project.category}
                    </span>
                    {project.urlLabel && (
                      <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        {project.urlLabel}
                      </span>
                    )}
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                        {project.role}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                      <ArrowUpRight className="arrow-icon h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.tagline}
                  </p>

                  {/* Interactive Hardware-Clean Venture Mini-Demo */}
                  {project.id === 'chalka' && <ChalkaMiniDemo />}
                  {project.id === 'facility-manager' && <FacilityManagerMiniDemo />}
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="shrink-0 font-mono-tech text-[11px] font-medium text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    Architecture →
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Second Row: 3 Production Engineering Platforms */}
        <div className="mt-10 mb-4 flex items-center justify-between">
          <h3 className="text-xs font-medium text-[var(--ink-muted)]">
            Platform &amp; Product Engineering
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {engineeringWork.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05} className="flex">
              <article
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${project.name} architecture dossier`}
                className="hover-lift hover-arrow-shift group flex w-full cursor-pointer flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    <span className="text-[var(--accent)]">{project.number}</span>
                    <span>{project.category}</span>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                        {project.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{project.role}</p>
                    </div>
                    <ArrowUpRight className="arrow-icon mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent)]" />
                  </div>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                    {project.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3.5">
                    {project.specs.map((spec) => (
                      <span
                        key={spec.label}
                        className="font-mono-tech rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[11px] text-[var(--ink)]"
                      >
                        {spec.value}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5 font-mono-tech text-[11px]">
                  <span className="truncate text-[var(--ink-muted)]">
                    {project.stack.slice(0, 3).join(' · ')}
                  </span>
                  <span className="ml-2 shrink-0 font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                    Read →
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Earlier Systems & Open Source Archive */}
        <div className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xs font-medium text-[var(--ink-muted)]">
              Additional Production Systems &amp; Open Source
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHIVE_SYSTEMS.map((item, idx) => {
              const Wrapper = item.url ? 'a' : 'div';
              const linkProps = item.url
                ? { href: item.url, target: '_blank', rel: 'noreferrer' }
                : {};
              return (
                <Reveal key={item.id} delay={idx * 0.04} className="flex">
                  <Wrapper
                    {...linkProps}
                    className="hover-lift hover-arrow-shift flex w-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <div>
                      <div className="mb-2 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                        {item.domain}
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-[var(--ink)]">{item.name}</h4>
                        {item.url && (
                          <ArrowUpRight className="arrow-icon h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">{item.org}</p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </Wrapper>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
