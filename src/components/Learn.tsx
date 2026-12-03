import LoopVideo from "@/components/LoopVideo";
import { Ornament } from "@/components/Motifs";
import type { ReactNode } from "react";

const CORAL = "#5c181a";

// Small line icons (24×24, stroke = currentColor)
const icon = (children: ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const icons = {
  drop: icon(<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />),
  palette: icon(
    <>
      <path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8Z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10" cy="7" r="1" />
      <circle cx="15" cy="7.5" r="1" />
    </>
  ),
  eye: icon(
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  brush: icon(
    <>
      <path d="M14 4 20 10l-7 7-6-6 7-7Z" />
      <path d="M7 11 4 14a2.8 2.8 0 0 0 4 4l3-3" />
    </>
  ),
  ring: icon(
    <>
      <circle cx="12" cy="15" r="6" />
      <path d="m9 4 3 5 3-5-3-1-3 1Z" />
    </>
  ),
  kit: icon(
    <>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M9 8V5h6v3M3 13h18" />
    </>
  ),
  certificate: icon(
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="m9 13.5-1.5 7L12 18l4.5 2.5-1.5-7" />
    </>
  ),
  live: icon(
    <>
      <rect x="2.5" y="6" width="13" height="12" rx="2" />
      <path d="m15.5 10 6-3v10l-6-3" />
    </>
  ),
  heart: icon(<path d="M12 20s-8-4.8-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.2-8 11-8 11Z" />),
};

// PLACEHOLDER curriculum — adjust to match the actual workshop.
const left = [
  { icon: icons.drop, title: "Skin Prep & Priming", sub: "The Flawless Start" },
  { icon: icons.palette, title: "Foundation & Colour Match", sub: "For Every Skin Tone" },
  { icon: icons.eye, title: "Eye Makeup", sub: "Cut Crease & Smokey" },
];
const right = [
  { icon: icons.brush, title: "Contour & Highlight", sub: "Sculpt & Glow" },
  { icon: icons.ring, title: "Bridal & HD Looks", sub: "Long-Wear Techniques" },
  { icon: icons.kit, title: "Pro Kit & Hygiene", sub: "Tools, Brands & Care" },
];
const perks = [
  { icon: icons.certificate, label: "Certificate" },
  { icon: icons.live, label: "Live Demos" },
  { icon: icons.heart, label: "Post-Class Support" },
];

// PLACEHOLDER figure — share of workshop time spent practising.
const PRACTICE = 80;

function Topic({ icon, title, sub }: { icon: ReactNode; title: string; sub: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream" style={{ color: CORAL }}>
        {icon}
      </span>
      <h3 className="mt-4 text-base [overflow-wrap:anywhere] sm:text-lg">{title}</h3>
      <p className="mt-1 text-sm text-maroon/70">{sub}</p>
    </div>
  );
}

function Gauge({ value }: { value: number }) {
  const bars = 25;
  const cx = 150;
  const cy = 150;
  const filled = Math.round((value / 100) * bars);
  // maroon → light maroon across the filled bars
  const from = [92, 24, 26];
  const to = [190, 140, 135];

  return (
    <svg viewBox="0 0 300 165" className="w-full max-w-sm" role="img" aria-label={`${value}% hands-on practice`}>
      {Array.from({ length: bars }, (_, i) => {
        const a = Math.PI - (i / (bars - 1)) * Math.PI; // 180° → 0°
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        const t = filled > 1 ? i / (filled - 1) : 0;
        const color =
          i < filled
            ? `rgb(${from.map((c, k) => Math.round(c + (to[k] - c) * t)).join(",")})`
            : "#f6eee5";
        return (
          <line
            key={i}
            x1={cx + 100 * cos}
            y1={cy - 100 * sin}
            x2={cx + 140 * cos}
            y2={cy - 140 * sin}
            stroke={color}
            strokeWidth="11"
            strokeLinecap="round"
          />
        );
      })}
      <text x={cx} y={cy - 10} textAnchor="middle" className="font-beautique" fontSize="48" fill="#5c181a">
        {value}%
      </text>
    </svg>
  );
}

export default function Learn() {
  return (
    <section id="learn" className="bg-cream py-16 text-maroon md:py-24">
      <div className="mx-auto w-full max-w-[1920px] px-6 sm:px-10 lg:px-16 xl:px-28">
        {/* Heading */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm">
            <span className="h-2 w-2 rounded-full" style={{ background: CORAL }} />
            What You&apos;ll Learn
          </span>
          <h2 className="font-beautique mt-6 text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Skills, Practice &amp; Confidence
          </h2>
          <p className="mt-5 leading-relaxed text-maroon/80 sm:text-lg">
            From flawless skin prep to long-wear bridal looks, learn the professional techniques we use every day,
            with live demos, hands-on practice and personal guidance at every step.
          </p>
          <Ornament className="mt-8" />
        </div>

        <div className="mt-12 grid gap-6 md:mt-16 2xl:grid-cols-[3fr_2fr]">
          {/* Topics around the image */}
          <div className="grid grid-cols-2 items-start gap-x-6 gap-y-8 rounded-3xl bg-white p-6 sm:p-10 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-10">
            <div className="contents md:grid md:gap-12">
              {left.map((t) => (
                <Topic key={t.title} {...t} />
              ))}
            </div>

            <div className="relative order-first col-span-2 mx-auto md:col-span-1 aspect-[9/16] w-full max-w-[280px] overflow-hidden rounded-3xl md:order-none md:w-[200px] lg:w-[260px]">
              <LoopVideo src="/instagram/reels/04-DgcwX-1zxkh.mp4" poster="/instagram/covers/04-DgcwX-1zxkh.jpg" className="absolute inset-0" />
            </div>

            <div className="contents md:grid md:gap-12">
              {right.map((t) => (
                <Topic key={t.title} {...t} />
              ))}
            </div>
          </div>

          {/* Hands-on gauge */}
          <div className="flex flex-col rounded-3xl bg-white p-6 sm:p-10">
            <h3 className="font-beautique text-3xl leading-tight sm:text-4xl">Hands-On Learning</h3>
            <p className="mt-1 text-maroon/70">Most of the class is spent practising, not watching</p>

            <div className="flex flex-1 items-center justify-center py-8">
              <Gauge value={PRACTICE} />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {perks.map(({ icon, label }) => (
                <div key={label} className="flex min-w-0 flex-col gap-3 rounded-2xl bg-cream p-3 sm:p-4">
                  <span style={{ color: CORAL }}>{icon}</span>
                  <span className="text-xs leading-snug [overflow-wrap:anywhere] sm:text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
