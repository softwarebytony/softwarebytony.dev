import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface ClipTabItem<T extends string> {
  id: T;
  label: string;
  count?: number;
}

interface ClipTabsProps<T extends string> {
  items: ClipTabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Dual-layer clip-path tab bar (Emil Kowalski pattern):
 * Duplicates the tab list as an inverted active layer clipped to the active button's exact box,
 * producing an optical color-inversion wipe without timing mismatches.
 */
export function ClipTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  size = 'md',
  className = '',
}: ClipTabsProps<T>) {
  const listRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [clipPath, setClipPath] = useState<string>('inset(0 100% 0 0 round 999px)');
  const [ready, setReady] = useState(false);

  const measure = useCallback(() => {
    const list = listRef.current;
    const activeBtn = buttonRefs.current[value];
    if (!list || !activeBtn) return;

    const listWidth = list.offsetWidth;
    if (listWidth === 0) return;

    const left = activeBtn.offsetLeft;
    const width = activeBtn.offsetWidth;
    const right = Math.max(0, listWidth - (left + width));

    const leftPct = (left / listWidth) * 100;
    const rightPct = (right / listWidth) * 100;
    setClipPath(`inset(0 ${rightPct.toFixed(2)}% 0 ${leftPct.toFixed(2)}% round 999px)`);
    setReady(true);
  }, [value]);

  useLayoutEffect(() => {
    measure();
  }, [measure, items]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(list);
    return () => observer.disconnect();
  }, [measure]);

  const padClass = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-[13px]';

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-1 ${className}`}
    >
      {/* Base interactive layer */}
      <div ref={listRef} className="relative flex items-center gap-0.5">
        {items.map((item) => {
          const isActive = item.id === value;
          return (
            <button
              key={item.id}
              ref={(el) => {
                buttonRefs.current[item.id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(item.id)}
              className={`pressable relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full font-medium whitespace-nowrap text-[var(--ink-secondary)] hover:text-[var(--ink)] ${padClass}`}
            >
              <span>{item.label}</span>
              {typeof item.count === 'number' && (
                <span className="font-mono-tech text-[10px] opacity-65">{item.count}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Inverted active clip-path layer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-1 z-20 flex items-center gap-0.5 rounded-full bg-[var(--ink)] text-[var(--bg)] ${
          ready ? 'clip-tab-overlay opacity-100' : 'opacity-0'
        }`}
        style={{ clipPath }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className={`inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap ${padClass}`}
          >
            <span>{item.label}</span>
            {typeof item.count === 'number' && (
              <span className="font-mono-tech text-[10px] opacity-75">{item.count}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
