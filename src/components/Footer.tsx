import Image from "next/image";
import Link from "next/link";

const menu = [
  { label: "About", href: "#about" },
  { label: "What You'll Learn", href: "#learn" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reels", href: "#reels" },
  { label: "FAQ", href: "#faq" },
  { label: "Register", href: "#register" },
];

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/dsmakeoverartistry",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Call 074017 88799",
    href: "tel:+917401788799",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
      </svg>
    ),
  },
  {
    label: "Find us on Google Maps",
    href: "https://maps.google.com/?q=DSmakeoverartistry,+Chennai",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    ),
  },
];

// Cache Components is on, so `new Date()` must be cached to be prerendered.
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="bg-maroon text-cream">
      <div className="mx-auto w-full max-w-[1920px] px-6 pt-16 sm:px-10 md:pt-20 lg:px-16 xl:px-28">
        <div className="flex flex-col items-center gap-10 xl:flex-row xl:justify-between xl:gap-16">
          {/* Brand */}
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
            <Link href="/" aria-label="DSmakeoverartistry home" className="w-fit">
              <Image src="/logo-mark-white.png" alt="" width={195} height={160} className="h-16 w-auto" />
            </Link>
            <div className="flex gap-3">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 transition-colors hover:bg-cream hover:text-maroon"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Menu */}
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-x-7 text-lg md:gap-x-0 md:gap-y-3">
              {menu.map(({ label, href }, i) => (
                <li key={label} className="flex items-center">
                  {i > 0 && <span className="mx-6 hidden h-5 w-px bg-cream/40 md:block" aria-hidden="true" />}
                  <Link href={href} className="whitespace-nowrap py-2 transition-opacity hover:opacity-70 md:py-0">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-cream/30 py-6 text-center text-sm text-cream/60">
          © <CopyrightYear /> DSmakeoverartistry. All rights reserved.
        </div>

        {/* Big faded wordmark, scaled to the container width and cropped at the bottom */}
        <svg
          viewBox="0 0 1000 96"
          className="block w-full select-none text-cream/[0.07]"
          aria-hidden="true"
        >
          <text
            x="500"
            y="104"
            textAnchor="middle"
            textLength="990"
            lengthAdjust="spacingAndGlyphs"
            fontSize="115"
            fill="currentColor"
            className="font-beautique"
          >
            DSmakeoverartistry
          </text>
        </svg>
      </div>
    </footer>
  );
}
