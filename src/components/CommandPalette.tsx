import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Compass,
  Copy,
  Cpu,
  Layers,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onCopy: (text: string, label: string) => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onSelectProject,
  onCopy,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const navModeRef = useRef<'keyboard' | 'pointer'>('keyboard');

  const actions = useMemo<PaletteAction[]>(() => {
    const jump = (hash: string) => {
      onClose();
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    };

    const navActions: PaletteAction[] = [
      {
        id: 'nav-work',
        group: 'Navigate',
        label: 'Selected Work & Ventures',
        hint: '#work',
        icon: <Layers className="h-4 w-4" />,
        run: () => jump('#work'),
      },
      {
        id: 'nav-experience',
        group: 'Navigate',
        label: 'Experience',
        hint: '#experience',
        icon: <Briefcase className="h-4 w-4" />,
        run: () => jump('#experience'),
      },
      {
        id: 'nav-systems',
        group: 'Navigate',
        label: 'Systems & Credentials',
        hint: '#systems',
        icon: <Cpu className="h-4 w-4" />,
        run: () => jump('#systems'),
      },
      {
        id: 'nav-beyond',
        group: 'Navigate',
        label: 'Off the Clock (Sports, Games, Spotify)',
        hint: '#beyond',
        icon: <Compass className="h-4 w-4" />,
        run: () => jump('#beyond'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact & Profiles',
        hint: '#contact',
        icon: <Compass className="h-4 w-4" />,
        run: () => jump('#contact'),
      },
    ];

    const projectActions: PaletteAction[] = PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      group: 'Architecture Dossiers',
      label: `Inspect ${project.name}`,
      hint: project.category,
      icon: <ArrowUpRight className="h-4 w-4" />,
      run: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const utilityActions: PaletteAction[] = [
      {
        id: 'toggle-theme',
        group: 'Preferences & Links',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        hint: 'Theme',
        icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'copy-linkedin',
        group: 'Preferences & Links',
        label: 'Copy LinkedIn Profile URL',
        hint: 'in/softwarebytony',
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          onCopy(PROFILE.links.linkedin, 'LinkedIn URL');
          onClose();
        },
      },
      {
        id: 'copy-github',
        group: 'Preferences & Links',
        label: 'Copy GitHub Profile URL',
        hint: 'softwarebytony',
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          onCopy(PROFILE.links.github, 'GitHub URL');
          onClose();
        },
      },
      {
        id: 'open-chalka',
        group: 'Preferences & Links',
        label: 'Open Chalka (chalka.ng)',
        hint: 'External',
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          window.open(PROFILE.links.chalka, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-fm',
        group: 'Preferences & Links',
        label: 'Open Facility Manager (facilitymanager.ng)',
        hint: 'External',
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          window.open(PROFILE.links.facilityManager, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-chess',
        group: 'Preferences & Links',
        label: 'Challenge on Chess.com',
        hint: 'checkbytony',
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          window.open(PROFILE.links.chess, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-spotify',
        group: 'Preferences & Links',
        label: 'Open Spotify Profile',
        hint: 'musicbytony',
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          window.open(PROFILE.links.spotify, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...navActions, ...projectActions, ...utilityActions];
  }, [theme, onClose, onToggleTheme, onSelectProject, onCopy]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    navModeRef.current = 'keyboard';
    inputRef.current?.focus();
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [query]);

  // Keep the keyboard-selected item scrolled into view (instant, nearest edge)
  useEffect(() => {
    if (!open || navModeRef.current !== 'keyboard') return;
    const el = itemRefs.current[activeIndex];
    if (!el) return;
    if (activeIndex === 0 && listRef.current) {
      listRef.current.scrollTop = 0;
    } else {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [open, activeIndex, filtered]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        navModeRef.current = 'keyboard';
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        navModeRef.current = 'keyboard';
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Home') {
        e.preventDefault();
        navModeRef.current = 'keyboard';
        setActiveIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        navModeRef.current = 'keyboard';
        setActiveIndex(Math.max(0, filtered.length - 1));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div onClick={onClose} className="fixed inset-0 bg-black/50 backdrop-blur-[2px]" />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] shadow-[var(--shadow-elevated)]">
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to work, inspect a dossier, switch theme..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div
          ref={listRef}
          role="listbox"
          onPointerMove={() => {
            navModeRef.current = 'pointer';
          }}
          className="max-h-80 overflow-y-auto scroll-py-2 p-2"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-[var(--ink-muted)]">
              No matching commands for “{query}”.
            </div>
          ) : (
            filtered.map((action, index) => {
              const isSelected = index === activeIndex;
              const prevGroup = index > 0 ? filtered[index - 1].group : null;
              return (
                <div key={action.id}>
                  {action.group !== prevGroup && (
                    <div className="px-3 pt-2.5 pb-1 font-mono-tech text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                      {action.group}
                    </div>
                  )}
                  <button
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseMove={() => {
                      if (navModeRef.current === 'pointer' && activeIndex !== index) {
                        setActiveIndex(index);
                      }
                    }}
                    onClick={action.run}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${
                      isSelected
                        ? 'bg-[var(--ink)] text-[var(--bg)]'
                        : 'text-[var(--ink)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <span className={isSelected ? 'opacity-90' : 'text-[var(--ink-muted)]'}>
                        {action.icon}
                      </span>
                      <span className="truncate font-medium">{action.label}</span>
                    </span>
                    {action.hint && (
                      <span
                        className={`font-mono-tech shrink-0 text-[11px] ${
                          isSelected ? 'opacity-75' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {action.hint}
                      </span>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg)] px-4 py-2 font-mono-tech text-[10px] text-[var(--ink-muted)]">
          <span>↑↓ navigate · ↵ select</span>
          <span>ESC close</span>
        </div>
      </div>
    </div>
  );
}
