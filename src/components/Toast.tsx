import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="sonner-toast fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--ink)] px-4 py-2.5 text-xs font-medium text-[var(--bg)] shadow-[var(--shadow-elevated)]"
    >
      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
        <Check className="h-2.5 w-2.5 stroke-[3]" />
      </span>
      <span>{message}</span>
    </div>
  );
}
