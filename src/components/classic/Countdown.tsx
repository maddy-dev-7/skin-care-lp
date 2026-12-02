"use client";

import { useEffect, useState } from "react";
import { EVENT } from "./content";
import { Brush, Sparkle } from "./icons";
import { Container } from "./ui";

const START = new Date(EVENT.start).getTime();

function getTimeLeft(now: number) {
  const diff = Math.max(START - now, 0);
  return [
    { label: "Days", value: Math.floor(diff / 86_400_000) },
    { label: "Hours", value: Math.floor(diff / 3_600_000) % 24 },
    { label: "Minutes", value: Math.floor(diff / 60_000) % 60 },
    { label: "Seconds", value: Math.floor(diff / 1000) % 60 },
  ];
}

export default function Countdown() {
  // null until the browser takes over, so server and client render the same HTML
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  const details = [
    { label: "Dates", value: EVENT.dates },
    { label: "Venue", value: `${EVENT.city} Studio` },
  ];

  return (
    <section id="workshop" className="relative scroll-mt-20 overflow-hidden bg-wine-deep py-20 text-ivory lg:py-24">
      {/* Faint concentric rings */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full border border-ivory/5" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full border border-ivory/5" aria-hidden="true" />
      {/* Large faint brush turning slowly in the background */}
      <Brush className="pointer-events-none absolute -bottom-24 -right-24 h-[420px] w-[420px] animate-spin-slow text-ivory/[0.04]" />
      <Sparkle className="pointer-events-none absolute right-[8%] top-10 h-4 w-4 animate-twinkle text-peach" />
      <Sparkle className="pointer-events-none absolute bottom-12 left-[46%] h-3 w-3 animate-twinkle text-peach [animation-delay:-1.4s]" />

      <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-peach sm:text-xs">The upcoming batch</p>
          <h2 className="mt-5 text-4xl font-light leading-tight tracking-[-0.025em] sm:text-5xl">
            {EVENT.title}
          </h2>

          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            {details.map(({ label, value }) => (
              <div key={label} className="border-l border-peach/40 pl-4">
                <dt className="text-[10px] uppercase tracking-[0.28em] text-ivory/50">{label}</dt>
                <dd className="mt-2 text-sm font-light sm:text-base">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Timer */}
        <div className="grid grid-cols-4 border border-ivory/15">
          {getTimeLeft(now ?? START).map(({ label, value }, i) => (
            <div
              key={label}
              className={`flex flex-col items-center py-8 sm:py-12 ${i > 0 ? "border-l border-ivory/15" : ""}`}
            >
              <span className="text-4xl font-extralight tabular-nums sm:text-6xl">
                {now === null ? "--" : String(value).padStart(2, "0")}
              </span>
              <span className="mt-3 text-[9px] uppercase tracking-[0.28em] text-peach sm:text-[10px]">{label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
