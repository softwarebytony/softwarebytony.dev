import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITY_GROUPS, CERTIFICATIONS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function CapabilitiesSection() {
  const [selectedByGroup, setSelectedByGroup] = useState<Record<string, string>>({});

  return (
    <section id="systems" className="border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                Systems &amp; Credentials
              </p>
              <h2 className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                Crafted across the full stack.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
              Select or hover any capability below to inspect where it has been deployed in production.
            </p>
          </div>
        </Reveal>

        {/* 2x2 Architectural Capability Matrix */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CAPABILITY_GROUPS.map((group, idx) => {
            const activeName = selectedByGroup[group.id] ?? group.skills[0].name;
            const activeSkill =
              group.skills.find((s) => s.name === activeName) ?? group.skills[0];

            return (
              <Reveal key={group.id} delay={idx * 0.05} className="flex">
                <div className="flex w-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                <div>
                  <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px]">
                    <span className="text-[var(--accent)]">{group.index}</span>
                    <span className="text-[var(--ink-muted)]">
                      {group.skills.length} capabilities
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--ink-secondary)]">{group.subtitle}</p>

                  {/* Interactive Skill Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const isSelected = skill.name === activeSkill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onMouseEnter={() =>
                            setSelectedByGroup((prev) => ({ ...prev, [group.id]: skill.name }))
                          }
                          onClick={() =>
                            setSelectedByGroup((prev) => ({ ...prev, [group.id]: skill.name }))
                          }
                          className={`pressable cursor-pointer rounded-md border px-2.5 py-1.5 font-mono-tech text-xs transition-colors ${
                            isSelected
                              ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                              : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Production Cross-Reference Bar */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5 text-xs">
                  <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    Used in
                  </span>
                  <span className="font-medium text-[var(--ink)]">
                    {activeSkill.usedAt.join(' · ')}
                  </span>
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>

        {/* Certifications Ledger */}
        <div className="mt-14">
          <div className="mb-4">
            <h3 className="text-xs font-medium text-[var(--ink-muted)]">
              Certifications &amp; Verified Credentials
            </h3>
          </div>

          <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.id}
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="hover-arrow-shift group flex flex-col justify-between gap-2 px-5 py-4 transition-colors hover:bg-[var(--bg)] sm:flex-row sm:items-center"
              >
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="text-sm font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {cert.title}
                  </span>
                  <span className="text-xs text-[var(--ink-secondary)]">{cert.issuer}</span>
                </div>

                <div className="flex items-center gap-3 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  {cert.detail && <span className="hidden md:inline">{cert.detail}</span>}
                  <span className="text-[var(--ink-secondary)] group-hover:text-[var(--accent)]">
                    Verify
                  </span>
                  <ArrowUpRight className="arrow-icon h-3.5 w-3.5 text-[var(--ink-secondary)] group-hover:text-[var(--accent)]" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
