import { ArrowUpRight, Copy } from 'lucide-react';
import { PERSONAL, PROFILE } from '../data/portfolio';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onCopy: (text: string, label: string) => void;
}

const CONTACT_CHANNELS = [
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/softwarebytony',
    href: PROFILE.links.linkedin,
  },
  {
    label: 'GitHub',
    value: 'github.com/softwarebytony',
    href: PROFILE.links.github,
  },
  {
    label: 'Chalka',
    value: 'chalka.ng',
    href: PROFILE.links.chalka,
  },
  {
    label: 'Facility Manager',
    value: 'facilitymanager.ng',
    href: PROFILE.links.facilityManager,
  },
  {
    label: 'Axiom Labs',
    value: 'axiomlabs.ng',
    href: PROFILE.links.axiom,
  },
];

export function Footer({ onCopy }: FooterProps) {
  return (
    <footer id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Contact</p>
            <h2 className="mt-2 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
              Let&rsquo;s build something worth shipping.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {PROFILE.bioExtended}
            </p>

            {/* *bytony Social Strip */}
            <div className="mt-8">
              <p className="font-mono-tech text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                Elsewhere · *bytony
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {PERSONAL.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="pressable hover-arrow-shift inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                  >
                    <span className="font-medium text-[var(--ink)]">{social.label}</span>
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      {social.handle}
                    </span>
                    <ArrowUpRight className="arrow-icon h-3 w-3 opacity-60" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              {CONTACT_CHANNELS.map((channel) => (
                <div
                  key={channel.label}
                  className="flex items-center justify-between gap-3 px-4 py-3.5"
                >
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover-arrow-shift group flex min-w-0 flex-1 items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                        {channel.label}
                      </div>
                      <div className="truncate text-sm font-medium text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                        {channel.value}
                      </div>
                    </div>
                    <ArrowUpRight className="arrow-icon h-4 w-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)]" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onCopy(channel.href, `${channel.label} URL`)}
                    aria-label={`Copy ${channel.label} link`}
                    title={`Copy ${channel.label} link`}
                    className="pressable flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                  >
                    <Copy className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Colophon Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-6 font-mono-tech text-[11px] text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <span className="inline-flex items-center gap-2.5">
            <BrandMark className="h-5 w-5 shrink-0 text-[var(--ink)]" />
            <span>
              softwarebytony.dev · {PROFILE.fullName} · {PROFILE.location}
            </span>
          </span>
          <span>Press ⌘K anywhere for quick navigation</span>
        </div>
      </div>
    </footer>
  );
}
