import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { EXPERIENCES, type ExperienceDomain } from '../data/portfolio';
import { ClipTabs, type ClipTabItem } from './ClipTabs';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  const [domain, setDomain] = useState<ExperienceDomain>('all');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(['axiom-labs', 'urban-sports-club', 'rise'])
  );
  const reduce = useReducedMotion();

  const filtered = useMemo(() => {
    if (domain === 'all') return EXPERIENCES;
    return EXPERIENCES.filter((item) => item.domains.includes(domain));
  }, [domain]);

  const tabItems: ClipTabItem<ExperienceDomain>[] = useMemo(
    () => [
      { id: 'all', label: 'All Roles', count: EXPERIENCES.length },
      {
        id: 'founding',
        label: 'Founding & Lead',
        count: EXPERIENCES.filter((e) => e.domains.includes('founding')).length,
      },
      {
        id: 'fullstack',
        label: 'Fullstack & Cloud',
        count: EXPERIENCES.filter((e) => e.domains.includes('fullstack')).length,
      },
      {
        id: 'fintech',
        label: 'Fintech & Web',
        count: EXPERIENCES.filter((e) => e.domains.includes('fintech')).length,
      },
    ],
    []
  );

  const allExpanded = filtered.every((item) => expandedIds.has(item.id));

  const toggleOne = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(filtered.map((item) => item.id)));
    }
  };

  return (
    <section id="experience" className="border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Experience</p>
              <h2 className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                Across fintech, SaaS &amp; ventures.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="overflow-x-auto pb-1">
                <ClipTabs
                  ariaLabel="Filter experience by focus area"
                  size="sm"
                  value={domain}
                  onChange={setDomain}
                  items={tabItems}
                />
              </div>

              <button
                type="button"
                onClick={toggleAll}
                className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              >
                <ChevronsUpDown className="h-3.5 w-3.5" />
                <span>{allExpanded ? 'Collapse all' : 'Expand all'}</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Fluid Spring-Reflowing Scope Ledger */}
        <div className="border-b border-[var(--border)]">
          <AnimatePresence initial={false} mode="popLayout">
            {filtered.map((item, idx) => {
              const isOpen = expandedIds.has(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout={reduce ? false : 'position'}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)' }}
                  animate={reduce ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, transform: 'scale(0.98)' }}
                  transition={
                    reduce
                      ? { duration: 0.12 }
                      : {
                          opacity: { duration: 0.2, ease: [0.23, 1, 0.32, 1] },
                          layout: { type: 'spring', stiffness: 420, damping: 36, mass: 0.8 },
                        }
                  }
                  className={`group ${idx > 0 ? 'border-t border-[var(--border)]' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleOne(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer flex-col gap-3 py-5 text-left transition-colors hover:bg-[color-mix(in_srgb,var(--surface)_65%,transparent)] sm:px-3 md:grid md:grid-cols-12 md:items-baseline md:gap-6"
                  >
                    {/* Column 1: Domain & Scale */}
                    <div className="md:col-span-3">
                      <div className="text-xs font-medium text-[var(--ink)]">{item.scopeLabel}</div>
                      <div className="mt-0.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        {item.scaleTag}
                      </div>
                    </div>

                    {/* Column 2: Company & Role */}
                    <div className="md:col-span-6">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h3 className="text-base font-semibold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                          {item.company}
                        </h3>
                        <span className="text-sm text-[var(--ink-secondary)]">— {item.role}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                        {item.summary}
                      </p>
                    </div>

                    {/* Column 3: Location & Chevron */}
                    <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                      <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        {item.location}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 border-[var(--border-strong)] text-[var(--ink)]' : ''
                        }`}
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>

                  {/* Interruptible CSS Grid Accordion Panel */}
                  <div className="accordion-grid" data-open={isOpen}>
                    <div className="accordion-inner">
                      <div className="pb-6 sm:px-3 md:grid md:grid-cols-12 md:gap-6">
                        <div className="hidden md:col-span-3 md:block" />
                        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 md:col-span-9">
                          <p className="text-sm leading-relaxed text-[var(--ink)]">{item.summary}</p>

                          {item.highlights.length > 0 && (
                            <ul className="mt-4 space-y-2">
                              {item.highlights.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]"
                                >
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3.5">
                            <div className="flex flex-wrap gap-1.5">
                              {item.stack.map((skill) => (
                                <span
                                  key={skill}
                                  className="font-mono-tech rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>

                            {item.url && (
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noreferrer"
                                className="hover-arrow-shift inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-[var(--accent)] hover:underline"
                              >
                                <span>{item.url.replace(/^https?:\/\//, '')}</span>
                                <ArrowUpRight className="arrow-icon h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
