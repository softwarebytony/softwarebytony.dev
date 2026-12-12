import { useId } from 'react';

interface BrandMarkProps {
  className?: string;
  animateOnMount?: boolean;
}

/**
 * Keystone AO (1A · Interlock Cut):
 * Razor-sharp mitered A clipped flush to the exact y=32 baseline of the O ring,
 * with a clean negative-space weave and a cobalt keystone locked to (15.8, 23).
 */
export function BrandMark({ className = 'h-7 w-7', animateOnMount = false }: BrandMarkProps) {
  const uid = useId();
  const maskId = `ao-cut-${uid}`;
  const clipId = `ao-base-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} brand-mark-svg`}
    >
      <defs>
        <mask id={maskId}>
          <rect width="40" height="40" fill="white" />
          <circle cx="25.5" cy="23" r="9.6" fill="black" />
        </mask>
        <clipPath id={clipId}>
          <rect x="0" y="6" width="40" height="26" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <path
          d="M5.2 33.5L15.8 9.2L26.4 33.5"
          pathLength={1}
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinejoin="miter"
          strokeMiterlimit="6"
          mask={`url(#${maskId})`}
          className={animateOnMount ? 'brand-draw-a' : undefined}
        />
      </g>

      <circle
        cx="25.5"
        cy="23"
        r="7.4"
        pathLength={1}
        stroke="currentColor"
        strokeWidth="3.2"
        className={animateOnMount ? 'brand-draw-o' : undefined}
      />

      <circle
        cx="15.8"
        cy="23"
        r="2.4"
        fill="var(--accent)"
        className={`brand-keystone ${animateOnMount ? 'brand-keystone-enter' : ''}`}
      />
    </svg>
  );
}
