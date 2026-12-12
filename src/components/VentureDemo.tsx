import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, KeyRound, QrCode, WifiOff } from 'lucide-react';

type ChalkaSurface = 'staff' | 'parent' | 'teacher' | 'student';

const CHALKA_APPS: Record<
  ChalkaSurface,
  { label: string; summary: string; meta: string }
> = {
  staff: {
    label: 'Staff',
    summary: 'Term fees overview, student records & offline gate verification.',
    meta: 'Office & Gate',
  },
  parent: {
    label: 'Parent',
    summary: 'Expiring pickup codes, Paystack fee clearance & pickup alerts.',
    meta: 'Guardian App',
  },
  teacher: {
    label: 'Teacher',
    summary: 'Mobile class register, CA/exam score sheets & PDF report cards.',
    meta: 'Classroom',
  },
  student: {
    label: 'Student',
    summary: 'Timed practice tests, homework submissions & term marks.',
    meta: 'Learner App',
  },
};

export function ChalkaMiniDemo() {
  const [surface, setSurface] = useState<ChalkaSurface>('staff');
  const [scanState, setScanState] = useState<'idle' | 'verified'>('idle');
  const pillId = useId();
  const reduce = useReducedMotion();

  const current = CHALKA_APPS[surface];

  const handleScan = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScanState((prev) => (prev === 'idle' ? 'verified' : 'idle'));
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5"
    >
      {/* 4-App Role Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Chalka native apps"
          className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface)] p-0.5"
        >
          {(Object.keys(CHALKA_APPS) as ChalkaSurface[]).map((key) => {
            const active = surface === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSurface(key)}
                className={`pressable relative cursor-pointer rounded px-2 py-1 font-mono-tech text-[11px] transition-colors ${
                  active ? 'text-[var(--bg)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`chalka-pill-${pillId}`}
                    transition={
                      reduce
                        ? { duration: 0.08 }
                        : { type: 'spring', stiffness: 500, damping: 38, mass: 0.7 }
                    }
                    className="absolute inset-0 rounded bg-[var(--ink)]"
                  />
                )}
                <span className="relative z-10">{CHALKA_APPS[key].label}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{current.meta}</span>
      </div>

      {/* Role Description */}
      <div className="mt-2.5 min-h-[34px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={surface}
            initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(3px)' }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-3px)' }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className="text-xs leading-relaxed text-[var(--ink-secondary)]"
          >
            {current.summary}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Tactile Offline Gate Scan Simulator */}
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
        <div className="flex min-w-0 items-center gap-2 font-mono-tech text-[11px]">
          <WifiOff className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
          <span className="truncate text-[var(--ink-secondary)]">
            {scanState === 'verified'
              ? 'Guardian approved · Logged offline'
              : 'Offline gate QR verification'}
          </span>
        </div>

        <button
          type="button"
          onClick={handleScan}
          className={`pressable inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono-tech text-[11px] font-medium transition-colors ${
            scanState === 'verified'
              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]'
          }`}
        >
          {scanState === 'verified' ? (
            <>
              <Check className="h-3 w-3 stroke-[2.5]" />
              <span>Verified</span>
            </>
          ) : (
            <>
              <QrCode className="h-3 w-3" />
              <span>Simulate scan</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

type EstateLevel = 'estate' | 'building' | 'unit';

const ESTATE_LEVELS: Record<
  EstateLevel,
  { label: string; scope: string; summary: string }
> = {
  estate: {
    label: 'Estate',
    scope: 'Subdomain Tenant',
    summary: 'White-label portal, estate-wide billing rules & Paystack settlement.',
  },
  building: {
    label: 'Building',
    scope: 'Block B · 4 Floors',
    summary: 'Shared facility maintenance, generator levies & utility metering.',
  },
  unit: {
    label: 'Unit',
    scope: 'Flat 4B · Resident',
    summary: 'Resident self-service, BuyPower token vending & visitor approvals.',
  },
};

const VISITOR_PASSES = ['FM-4829', 'FM-7193', 'FM-3056', 'FM-9412'];

export function FacilityManagerMiniDemo() {
  const [level, setLevel] = useState<EstateLevel>('estate');
  const [passIdx, setPassIdx] = useState(0);
  const [issuedCount, setIssuedCount] = useState(0);
  const pillId = useId();
  const reduce = useReducedMotion();

  const current = ESTATE_LEVELS[level];
  const passCode = VISITOR_PASSES[passIdx];

  const handleIssuePass = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPassIdx((prev) => (prev + 1) % VISITOR_PASSES.length);
    setIssuedCount((c) => c + 1);
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5"
    >
      {/* Multi-Tenant Estate Hierarchy Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Facility Manager hierarchy levels"
          className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface)] p-0.5"
        >
          {(Object.keys(ESTATE_LEVELS) as EstateLevel[]).map((key) => {
            const active = level === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setLevel(key)}
                className={`pressable relative cursor-pointer rounded px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                  active ? 'text-[var(--bg)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`fm-pill-${pillId}`}
                    transition={
                      reduce
                        ? { duration: 0.08 }
                        : { type: 'spring', stiffness: 500, damping: 38, mass: 0.7 }
                    }
                    className="absolute inset-0 rounded bg-[var(--ink)]"
                  />
                )}
                <span className="relative z-10">{ESTATE_LEVELS[key].label}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{current.scope}</span>
      </div>

      {/* Level Description */}
      <div className="mt-2.5 min-h-[34px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={level}
            initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(3px)' }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-3px)' }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className="text-xs leading-relaxed text-[var(--ink-secondary)]"
          >
            {current.summary}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Tactile One-Time Visitor Pass Generator */}
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
        <div className="flex min-w-0 items-center gap-2 font-mono-tech text-[11px]">
          <KeyRound className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
          <div className="flex items-center gap-1.5 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={passCode}
                initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)' }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-6px)' }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="font-medium text-[var(--ink)]"
              >
                {passCode}
              </motion.span>
            </AnimatePresence>
            <span className="truncate text-[var(--ink-muted)]">
              {issuedCount > 0 ? '· Active 4h pass' : '· Visitor code'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleIssuePass}
          className="pressable inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <span>New pass</span>
        </button>
      </div>
    </div>
  );
}
