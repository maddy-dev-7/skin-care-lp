"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Reels", href: "#reels" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-4 z-30 px-4 sm:top-6">
      <div className="mx-auto max-w-[1000px] rounded-3xl bg-cream/15 px-6 py-3 text-cream backdrop-blur-md sm:rounded-full sm:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center" aria-label="DSmakeoverartistry home">
            {/* White, transparent copy of the symbol from logo.webp */}
            <Image
              src="/logo-mark-white.png"
              alt=""
              width={195}
              height={160}
              priority
              className="h-11 w-auto shrink-0"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 md:flex lg:gap-8">
            {navLinks.map((link, i) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[17px] transition-opacity hover:opacity-70 ${
                  i === 0 ? "border-b-2 border-cream pb-0.5" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#"
              className="rounded-full bg-cream px-5 py-2 text-[15px] text-maroon transition-colors hover:bg-cream/85"
            >
              Reserve a Slot
            </Link>
          </nav>

          <div className="flex items-center gap-4 md:hidden">
            {/* Mobile menu button */}
            <button
              type="button"
              className="-mr-2.5 flex h-11 w-11 items-center justify-center md:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {open && (
          <nav className="mt-3 flex flex-col border-t border-cream/20 pb-2 pt-2 md:hidden">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} onClick={() => setOpen(false)} className="py-2.5">
                {link.label}
              </Link>
            ))}
            <Link
              href="#"
              onClick={() => setOpen(false)}
              className="mt-2 w-fit rounded-full bg-cream px-5 py-2.5 text-maroon"
            >
              Reserve a Slot
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
