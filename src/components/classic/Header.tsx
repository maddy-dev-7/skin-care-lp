"use client";

import Link from "next/link";
import { useState } from "react";
import { EVENT, NAV } from "./content";
import { Button, LogoMark } from "./ui";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-wine-deep px-4 py-2.5 text-center text-[10px] uppercase tracking-[0.28em] text-ivory/80 sm:text-[11px]">
        Next workshop <span className="mx-2 text-peach">◆</span> {EVENT.dates}
        <span className="mx-2 text-peach">◆</span> {EVENT.city}
      </div>

      <header className="sticky top-0 z-40 border-b border-wine/10 bg-ivory/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-8 lg:px-12">
          <Link href="/lp-v2" className="flex items-center gap-3 text-wine" aria-label="DSmakeoverartistry home">
            <LogoMark className="h-10 w-12" />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="text-[15px] font-medium tracking-[0.04em]">DSmakeoverartistry</span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.32em] text-taupe">Makeup Workshop</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {NAV.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="relative text-xs uppercase tracking-[0.2em] text-ink/80 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-coral after:transition-all after:duration-300 hover:text-wine hover:after:w-full"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button href="#register" className="hidden !px-6 !py-3 sm:inline-flex">
              Reserve a Seat
            </Button>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-wine/20 text-wine lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-wine/10 px-4 pb-6 pt-2 sm:px-8 lg:hidden" aria-label="Mobile">
            {NAV.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="block border-b border-wine/10 py-4 text-sm uppercase tracking-[0.2em] text-wine"
              >
                {label}
              </Link>
            ))}
            <Button href="#register" onClick={() => setOpen(false)} className="mt-6 sm:hidden">
              Reserve a Seat
            </Button>
          </nav>
        )}
      </header>
    </>
  );
}
