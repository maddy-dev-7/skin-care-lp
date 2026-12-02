import Link from "next/link";
import { CONTACT, NAV, TAGLINE } from "./content";
import { Container, LogoMark } from "./ui";

// Cache Components is on, so `new Date()` must be cached to be prerendered.
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="bg-wine-night pt-20 text-ivory">
      <Container>
        <div className="flex flex-col items-center text-center">
          <LogoMark className="h-16 w-20 text-peach" />
          <p className="mt-5 text-2xl font-light tracking-[0.04em]">DSmakeoverartistry</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.32em] text-ivory/50">{TAGLINE}</p>
        </div>

        <nav aria-label="Footer" className="mt-12">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em] text-ivory/70">
            {[...NAV, { label: "Register", href: "#register" }].map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className="transition-colors hover:text-peach">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-12 grid gap-6 border-t border-ivory/10 py-10 text-center text-sm font-light text-ivory/60 md:grid-cols-3 md:text-left">
          <p className="md:max-w-xs">{CONTACT.address}</p>
          <p className="md:text-center">
            <a href={CONTACT.tel} className="hover:text-peach">{CONTACT.phone}</a>
          </p>
          <p className="md:text-right">
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-peach">
              Instagram
            </a>
          </p>
        </div>

        <p className="border-t border-ivory/10 py-6 text-center text-[10px] uppercase tracking-[0.28em] text-ivory/40">
          © <CopyrightYear /> DSmakeoverartistry. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
