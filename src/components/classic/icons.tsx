// Fine-line makeup illustrations for the /lp-v2 page. All use currentColor.

type IconProps = { className?: string };

const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Makeup brush, drawn on the diagonal and centred so it spins around its middle. */
export function Brush({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g transform="rotate(45 24 24)" {...line}>
        <path d="M24 2c5.5 4 6.8 10 4.8 14.5h-9.6C17.2 12 18.5 6 24 2Z" fill="currentColor" fillOpacity="0.18" />
        <path d="M21.5 6.5c-.8 2.5-.8 5.5 0 8" strokeOpacity="0.6" />
        <rect x="19.2" y="16.5" width="9.6" height="7" rx="1" />
        <path d="M19.2 19.5h9.6" strokeOpacity="0.6" />
        <path d="M20 23.5h8l-2.1 21a1.9 1.9 0 0 1-3.8 0Z" />
      </g>
    </svg>
  );
}

export function Lipstick({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 48" className={className} aria-hidden="true">
      <g {...line}>
        <path d="M8 20V9.5L16 4v16Z" fill="currentColor" fillOpacity="0.25" />
        <rect x="6.5" y="20" width="11" height="8" rx="1" />
        <rect x="4.5" y="28" width="15" height="18" rx="2" />
        <path d="M8 32v10" strokeOpacity="0.5" />
      </g>
    </svg>
  );
}

/** Powder compact with mirror lid. */
export function Compact({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <g {...line}>
        <circle cx="20" cy="20" r="17" />
        <circle cx="20" cy="20" r="12.5" fill="currentColor" fillOpacity="0.12" />
        <path d="M13.5 15.5a8 8 0 0 1 5-4.5" strokeOpacity="0.7" />
        <path d="M16 19.5a4.5 4.5 0 0 1 2.5-2.5" strokeOpacity="0.5" />
      </g>
    </svg>
  );
}

/** Eye with lashes. */
export function Lash({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 40 28" className={className} aria-hidden="true">
      <g {...line}>
        <path d="M3 16c9-10 25-10 34 0" />
        <path d="M3 16c9 8 25 8 34 0" />
        <circle cx="20" cy="16" r="4.2" fill="currentColor" fillOpacity="0.25" />
        <path d="M9 10.5 6.5 6M14.5 7.8 13 3M20 7V2M25.5 7.8 27 3M31 10.5 33.5 6" />
      </g>
    </svg>
  );
}

export function Drop({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 32" className={className} aria-hidden="true">
      <g {...line}>
        <path d="M12 2s8.5 9.5 8.5 16a8.5 8.5 0 0 1-17 0C3.5 11.5 12 2 12 2Z" fill="currentColor" fillOpacity="0.15" />
        <path d="M8 19a4 4 0 0 0 3 4" strokeOpacity="0.6" />
      </g>
    </svg>
  );
}

/** Foundation bottle with pump. */
export function Bottle({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 28 44" className={className} aria-hidden="true">
      <g {...line}>
        <path d="M11 4h7M14.5 4v6M10 10h9v6h-9Z" />
        <rect x="5" y="16" width="19" height="25" rx="3" fill="currentColor" fillOpacity="0.15" />
        <path d="M9 24h11" strokeOpacity="0.5" />
      </g>
    </svg>
  );
}

/** Four-point sparkle. */
export function Sparkle({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12Z" fill="currentColor" />
    </svg>
  );
}

/** Mascara wand. */
export function Mascara({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g transform="rotate(45 24 24)" {...line}>
        <rect x="20" y="26" width="8" height="20" rx="2" />
        <path d="M24 26V14" />
        <rect x="21" y="3" width="6" height="11" rx="3" fill="currentColor" fillOpacity="0.25" />
        <path d="M19.5 6h9M19.5 9h9M19.5 12h9" strokeOpacity="0.6" />
      </g>
    </svg>
  );
}
