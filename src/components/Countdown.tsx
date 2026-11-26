"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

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
    <section className="px-4 py-16 text-neutral-900 sm:px-6 md:py-24">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center gap-12 rounded-3xl bg-cream px-6 py-12 sm:px-10 md:gap-14 md:p-16">
        <h2 className="font-beautique text-center text-4xl leading-tight sm:text-5xl">
          Pulse Diagnosis Masterclass
        </h2>

        {/* Timer */}
        <div className="grid w-full grid-cols-2 gap-4 sm:w-auto sm:grid-cols-4 sm:gap-8">
          {timeLeft.map(({ label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center rounded-3xl bg-white px-6 py-6 sm:min-w-[150px]"
            >
              <span className="font-beautique text-5xl tabular-nums lg:text-6xl">
                {now === null ? "--" : String(value).padStart(2, "0")}
              </span>
              <span className="mt-2 text-sm uppercase tracking-[0.2em] text-neutral-600">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Date, venue & button */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
          <span className="flex items-center gap-3 rounded-full border border-neutral-900/15 px-5 py-2.5 text-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>
            May 6 &amp; 7, 2027
          </span>
          <span className="flex items-center gap-3 rounded-full border border-neutral-900/15 px-5 py-2.5 text-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            Chennai
          </span>

          <Link
            href="#"
            className="group flex w-fit items-center gap-3 rounded-full bg-neutral-900 py-2 pl-6 pr-2 text-lg text-white transition-colors hover:bg-neutral-700"
          >
            Register Now
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-neutral-900 transition-transform group-hover:rotate-45">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
