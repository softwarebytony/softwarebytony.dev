import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Copy, Check } from 'lucide-react';
import { FOCUS_LENSES, PROFILE, type FocusLens } from '../data/portfolio';
import { ClipTabs } from './ClipTabs';

interface HeroProps {
  onCopy: (text: string, label: string) => void;
}

export function Hero({ onCopy }: HeroProps) {
  const [activeLens, setActiveLens] = useState<FocusLens['id']>('product');
  const [copiedLink, setCopiedLink] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const lens = FOCUS_LENSES.find((item) => item.id === activeLens) ?? FOCUS_LENSES[0];

  const handleCopyProfile = () => {
    onCopy(PROFILE.links.linkedin, 'LinkedIn URL');
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <section id="top" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-24 lg:pt-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clean Swiss Typographic Hierarchy */}
          <div className="lg:col-span-7">
            <p
              className="reveal-line mb-5 text-xs font-medium tracking-wide text-[var(--ink-muted)]"
              style={{ animationDelay: '0ms' }}
            >
              {PROFILE.headline} · {PROFILE.location}
            </p>

            <h1 className="text-[2.5rem] leading-[1.12] font-semibold tracking-[-0.035em] text-[var(--ink)] sm:text-[3.35rem] lg:text-[3.85rem]">
              <span className="reveal-line block" style={{ animationDelay: '40ms' }}>
                Engineering resilient
              </span>
              <span className="reveal-line block" style={{ animationDelay: '85ms' }}>
                software, from
              </span>
              <span className="reveal-line block text-[var(--ink-secondary)]" style={{ animationDelay: '130ms' }}>
                interface to cloud.
              </span>
            </h1>

            <p
              className="reveal-line mt-7 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]"
              style={{ animationDelay: '175ms' }}
            >
              {PROFILE.bioLead}
            </p>

            {/* Primary CTA Row */}
            <div
              className="reveal-line mt-9 flex flex-wrap items-center gap-3"
              style={{ animationDelay: '220ms' }}
            >
              <a
                href="#work"
                className="pressable hover-arrow-shift inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] hover:opacity-90"
              >
                <span>Selected work</span>
                <ArrowDownRight className="arrow-icon h-4 w-4" />
              </a>

              <a
                href="#experience"
                className="pressable inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
              >
                <span>Experience</span>
              </a>

              <button
                type="button"
                onClick={handleCopyProfile}
                className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2.5 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>Copied LinkedIn</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy LinkedIn</span>
                  </>
                )}
              </button>
            </div>

            {/* Quiet Proof Links */}
            <div
              className="reveal-line mt-11 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--ink-secondary)]"
              style={{ animationDelay: '260ms' }}
            >
              <a
                href={PROFILE.links.chalka}
                target="_blank"
                rel="noreferrer"
                className="hover-arrow-shift inline-flex items-center gap-1 font-medium text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <span>chalka.ng</span>
                <ArrowUpRight className="arrow-icon h-3.5 w-3.5 opacity-55" />
              </a>
              <a
                href={PROFILE.links.facilityManager}
                target="_blank"
                rel="noreferrer"
                className="hover-arrow-shift inline-flex items-center gap-1 font-medium text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <span>facilitymanager.ng</span>
                <ArrowUpRight className="arrow-icon h-3.5 w-3.5 opacity-55" />
              </a>
              <a
                href={PROFILE.links.axiom}
                target="_blank"
                rel="noreferrer"
                className="hover-arrow-shift inline-flex items-center gap-1 font-medium text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <span>axiomlabs.ng</span>
                <ArrowUpRight className="arrow-icon h-3.5 w-3.5 opacity-55" />
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="hover-arrow-shift inline-flex items-center gap-1 font-medium text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <span>github/softwarebytony</span>
                <ArrowUpRight className="arrow-icon h-3.5 w-3.5 opacity-55" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Editorial Practice Lens Card (No Spotlight Glow) */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--ink-muted)]">Practice</span>
                <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  TS · React · .NET
                </span>
              </div>

              {/* Dual-layer clip-path lens switcher */}
              <div className="mb-6 overflow-x-auto pb-1">
                <ClipTabs
                  ariaLabel="Engineering practice lens"
                  size="sm"
                  value={activeLens}
                  onChange={setActiveLens}
                  items={FOCUS_LENSES.map((item) => ({ id: item.id, label: item.label }))}
                />
              </div>

              {/* Blur-bridged smooth state swap */}
              <div className="min-h-[248px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={lens.id}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, filter: 'blur(2px)', transform: 'translateY(3px)' }
                    }
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, filter: 'blur(0px)', transform: 'translateY(0px)' }
                    }
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, filter: 'blur(2px)', transform: 'translateY(-3px)' }
                    }
                    transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <h2 className="text-lg leading-snug font-semibold tracking-tight text-[var(--ink)]">
                      {lens.headline}
                    </h2>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                      {lens.description}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[var(--border)] py-4">
                      {lens.stats.map((stat) => (
                        <div key={stat.label}>
                          <div className="font-mono-tech text-base font-medium tracking-tight text-[var(--ink)]">
                            {stat.value}
                          </div>
                          <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {lens.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="font-mono-tech rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] text-[var(--ink-secondary)]"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
