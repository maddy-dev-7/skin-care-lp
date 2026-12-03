// Fine-line makeup illustrations + animated badges for the main page.
// Icons use currentColor, so colour them with text-maroon / text-cream.
// Animations (brush-twirl, spin-slow, float, twinkle) live in globals.css and stop for reduced-motion users.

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

/** Full-colour powder brush, lying on the diagonal. Used once (hero pill), so its gradient ids are fixed. */
export function PowderBrush({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 150 95" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pb-hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9b9a4" />
          <stop offset="0.45" stopColor="#a8604f" />
          <stop offset="1" stopColor="#4a1a17" />
        </linearGradient>
        <linearGradient id="pb-metal">
          <stop offset="0" stopColor="#a87f5c" />
          <stop offset="0.3" stopColor="#fbe9d2" />
          <stop offset="0.6" stopColor="#d3ab83" />
          <stop offset="1" stopColor="#8a6244" />
        </linearGradient>
        <linearGradient id="pb-handle">
          <stop offset="0" stopColor="#5a0f12" />
          <stop offset="0.3" stopColor="#c4564f" />
          <stop offset="0.55" stopColor="#86201f" />
          <stop offset="1" stopColor="#430a0d" />
        </linearGradient>
      </defs>
      <g transform="translate(116 13) rotate(50)">
        <g className="animate-brush-pop">
          <path d="M-11 46C-15 34-21 25-19 14-17 4-8 0 0 0S17 4 19 14C21 25 15 34 11 46Z" fill="url(#pb-hair)" />
          <path
            d="M-8 45C-11 32-14 22-12 9M-4 45C-5 30-6 18-5 5M0 45V4M4 45C5 30 6 18 5 5M8 45C11 32 14 22 12 9"
            fill="none"
            stroke="#fff"
            strokeOpacity="0.22"
            strokeWidth="0.8"
          />
          <path d="M-12 44h24l-2 25h-20Z" fill="url(#pb-metal)" />
          <path d="M-11.7 48h23.4M-10.4 64h20.8" stroke="#7a5539" strokeOpacity="0.5" strokeWidth="0.9" />
          <path d="M-10 69h20C12 90 9 120 6 170H-6C-9 120-12 90-10 69Z" fill="url(#pb-handle)" />
        </g>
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

/** Powder compact. */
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

/** Four-point sparkle. */
export function Sparkle({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12Z" fill="currentColor" />
    </svg>
  );
}

/**
 * Round badge: the text ring turns slowly while a brush twirls in the centre.
 * `id` must be unique on the page (it names the SVG text path).
 */
export function SpinBadge({
  id,
  text = "EXPERT HANDS ✦ EXCEPTIONAL BEAUTY ✦",
  className = "",
}: {
  id: string;
  text?: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <div className="absolute inset-0 rounded-full bg-cream shadow-xl shadow-maroon/15" />
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow text-maroon">
        <defs>
          <path id={id} d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
        </defs>
        <text fontSize="7.6" fill="currentColor" letterSpacing="0.5">
          {/* textLength = ring circumference (2π·38), so the phrase closes the circle exactly */}
          <textPath href={`#${id}`} textLength="236" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <Brush className="absolute inset-[30%] animate-brush-twirl text-maroon" />
    </div>
  );
}

/** Divider: hairline — sparkle · twirling brush · sparkle — hairline. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-maroon ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-current" />
      <Sparkle className="h-2.5 w-2.5 animate-twinkle text-maroon/60" />
      <Brush className="h-11 w-11 animate-brush-twirl" />
      <Sparkle className="h-2.5 w-2.5 animate-twinkle text-maroon/60 [animation-delay:-1.3s]" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-current" />
    </div>
  );
}
