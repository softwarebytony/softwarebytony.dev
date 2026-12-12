import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Command, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: (origin?: { x: number; y: number }) => void;
  onOpenPalette: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'systems', label: 'Systems' },
  { id: 'beyond', label: 'Beyond' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenPalette, activeSection }: NavbarProps) {
  const [valenciaTime, setValenciaTime] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const formatTime = () => {
      try {
        return new Intl.DateTimeFormat('en-GB', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
      } catch {
        return '';
      }
    };

    setValenciaTime(formatTime());
    const id = window.setInterval(() => setValenciaTime(formatTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const highlightedId = hoveredNav ?? activeSection;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled
          ? 'border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        {/* Identity + quiet Valencia time */}
        <div className="flex shrink-0 items-center gap-3.5">
          <a
            href="#top"
            className="pressable brand-link group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight whitespace-nowrap text-[var(--ink)]"
          >
            <BrandMark className="h-7 w-7 shrink-0 text-[var(--ink)]" animateOnMount />
            <span className="hidden sm:inline">Anthony Oyathelemhi</span>
          </a>

          <span className="hidden h-3.5 w-px bg-[var(--border)] lg:inline-block" aria-hidden="true" />

          <span
            className="hidden font-mono-tech text-[11px] whitespace-nowrap text-[var(--ink-muted)] lg:inline"
            title="Current local time in Valencia, Spain"
          >
            Valencia {valenciaTime ? `· ${valenciaTime} CET` : ''}
          </span>
        </div>

        {/* Center section links with spring-gliding pill */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden items-center gap-0.5 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isHighlighted = highlightedId === item.id;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onMouseEnter={() => setHoveredNav(item.id)}
                className={`pressable relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isHighlighted || isActive
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.1 }
                        : { type: 'spring', stiffness: 460, damping: 36, mass: 0.7 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--bg-subtle)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Utilities: Command Palette + Theme Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette (Command + K)"
            className="pressable inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="font-mono-tech rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--ink-muted)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onToggleTheme({
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
              });
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Hairline scroll progress rail pinned cleanly along header bottom */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1.5px] transition-opacity duration-200 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <motion.div
          className="h-full w-full origin-left bg-[var(--accent)]"
          style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
        />
      </div>
    </header>
  );
}
