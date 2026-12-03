"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Compact, Mascara, Sparkle } from "@/components/Motifs";

// Event start: 6 May 2027, 9:00 AM India time. Change this if the time differs.
const EVENT_DATE = new Date("2027-05-06T09:00:00+05:30").getTime();

function getTimeLeft(now: number) {
  const diff = Math.max(EVENT_DATE - now, 0);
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

  const timeLeft = getTimeLeft(now ?? EVENT_DATE);

  return (
    <section className="py-16 text-maroon md:py-24">
      <div className="mx-auto w-full max-w-[1920px] px-6 sm:px-10 lg:px-16 xl:px-28">
        <div className="relative flex w-full flex-col items-center gap-12 overflow-hidden rounded-3xl bg-cream px-6 py-12 sm:px-10 md:p-16 2xl:flex-row 2xl:justify-between 2xl:gap-16">
          {/* Floating makeup pieces */}
          <div className="pointer-events-none absolute inset-0 text-maroon/25" aria-hidden="true">
            <Mascara className="absolute -left-3 top-6 h-16 w-16 animate-float sm:h-20 sm:w-20" />
            <Compact className="absolute -right-2 bottom-6 h-14 w-14 animate-float [animation-delay:-3s] sm:h-16 sm:w-16" />
            <Sparkle className="absolute right-[18%] top-6 h-3 w-3 animate-twinkle text-maroon/50" />
            <Sparkle className="absolute bottom-8 left-[22%] h-2.5 w-2.5 animate-twinkle text-maroon/50 [animation-delay:-1.3s]" />
          </div>
          {/* Left: heading, date, venue & button */}
          <div className="flex flex-col items-center gap-8 2xl:items-start">
            <h2 className="font-beautique text-center text-3xl leading-tight sm:text-4xl 2xl:whitespace-nowrap 2xl:text-left">
              Pulse Diagnosis Masterclass
            </h2>

            <div className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3 2xl:flex-nowrap 2xl:justify-start">
              <span className="flex items-center gap-3 shrink-0 whitespace-nowrap rounded-full border border-maroon/15 px-4 py-2 text-base">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
                May 6 &amp; 7, 2027
              </span>
              <span className="flex items-center gap-3 shrink-0 whitespace-nowrap rounded-full border border-maroon/15 px-4 py-2 text-base">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                Chennai
              </span>

              <Link
                href="#"
                className="group flex w-fit shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-maroon py-1.5 pl-5 pr-1.5 text-base text-cream transition-colors hover:bg-maroon/90"
              >
                Register Now
                <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-cream text-maroon transition-transform group-hover:rotate-45">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>

          {/* Right: timer */}
          <div className="grid w-full shrink-0 grid-cols-2 gap-4 sm:w-auto sm:grid-cols-4 sm:gap-4">
            {timeLeft.map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-col items-center rounded-2xl bg-white px-4 py-4 sm:min-w-[110px]"
              >
                <span className="font-beautique text-4xl tabular-nums lg:text-5xl">
                  {now === null ? "--" : String(value).padStart(2, "0")}
                </span>
                <span className="mt-1 text-xs uppercase tracking-[0.2em] text-maroon/70">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
