import Image from "next/image";
import { EVENT, HERO_TEXT, STATS, TAGLINE } from "./content";
import { Brush, Compact, Lipstick, Sparkle } from "./icons";
import { Accent, Button, Container, Eyebrow, Heading } from "./ui";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-12 sm:pt-16 lg:pb-28 lg:pt-20">
      {/* Soft blush glow */}
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[640px] w-[640px] rounded-full bg-blush/30 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        {/* Text */}
        <div>
          <Eyebrow>{TAGLINE}</Eyebrow>

          <Heading as="h1" className="mt-8 text-[44px] sm:text-6xl lg:text-7xl xl:text-[88px]">
            Master the <Accent>Art</Accent>
            <Sparkle className="ml-2 inline-block h-[0.28em] w-[0.28em] animate-twinkle align-top text-peach" />
            <br />
            of Makeup
          </Heading>

          <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-taupe sm:text-lg">{HERO_TEXT}</p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#register">Reserve your seat</Button>
          </div>

          {/* Stats */}
          <dl className="mt-14 grid max-w-xl grid-cols-3 border-t border-wine/15 pt-8">
            {STATS.map(({ value, label }, i) => (
              <div key={label} className={i > 0 ? "border-l border-wine/15 pl-4 sm:pl-6" : "pr-4"}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl font-extralight text-wine sm:text-4xl">{value}</dd>
                <dd className="mt-2 text-[10px] uppercase tracking-[0.2em] text-taupe sm:text-[11px]">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Arched portrait with offset frame */}
        <div className="relative mx-auto w-full max-w-[440px]">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-coral/60 sm:translate-x-6 sm:translate-y-6" aria-hidden="true" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-sand">
            <Image
              src="/banner.jpg"
              alt="Model with a soft, glowing makeup look"
              fill
              priority
              sizes="(min-width: 1024px) 440px, 90vw"
              className="object-cover object-[62%_center]"
            />
          </div>

          {/* Spinning badge: text ring turns slowly, brush twirls in the centre */}
          <div className="absolute -right-2 -top-4 h-28 w-28 sm:-right-8 sm:-top-6 sm:h-36 sm:w-36" aria-hidden="true">
            <div className="absolute inset-0 rounded-full bg-ivory shadow-xl shadow-wine/10" />
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow text-wine">
              <defs>
                <path id="badge-ring" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
              </defs>
              <text fontSize="7.6" fill="currentColor">
                {/* textLength = ring circumference (2π·38), so the phrase closes the circle exactly */}
                <textPath href="#badge-ring" textLength="236" lengthAdjust="spacing">
                  EXPERT HANDS ✦ EXCEPTIONAL BEAUTY ✦
                </textPath>
              </text>
            </svg>
            <Brush className="absolute inset-[30%] animate-brush-twirl text-coral" />
          </div>

          {/* Floating makeup pieces */}
          <Lipstick className="absolute -left-6 top-16 h-16 w-8 animate-float text-wine/70 sm:-left-12 sm:h-20 sm:w-10" />
          <Compact className="absolute -right-3 bottom-24 h-12 w-12 animate-float text-coral [animation-delay:-3s] sm:-right-10 sm:h-14 sm:w-14" />
          <Sparkle className="absolute left-10 -top-2 h-5 w-5 animate-twinkle text-peach" />
          <Sparkle className="absolute -left-4 top-1/2 h-3 w-3 animate-twinkle text-coral [animation-delay:-1.2s]" />
          <Sparkle className="absolute -right-5 top-1/2 h-4 w-4 animate-twinkle text-peach [animation-delay:-0.6s]" />

          {/* Date medallion */}
          <div className="absolute -left-2 bottom-10 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-wine text-ivory shadow-2xl shadow-wine/30 ring-8 ring-ivory sm:-left-10 sm:h-36 sm:w-36">
            <span className="text-[9px] uppercase tracking-[0.28em] text-peach">Begins</span>
            <span className="mt-1 text-4xl font-extralight leading-none">{EVENT.shortDate.day}</span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.28em]">
              {EVENT.shortDate.month} {EVENT.shortDate.year}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
