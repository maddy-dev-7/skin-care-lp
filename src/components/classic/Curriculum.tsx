import type { CSSProperties } from "react";
import { CURRICULUM, PERKS, PRACTICE } from "./content";
import { Bottle, Brush, Drop, Lash, Lipstick, Sparkle } from "./icons";
import { Accent, Container, Eyebrow, Heading } from "./ui";

// One makeup illustration per module, in CURRICULUM order
const moduleIcons = [
  <Drop key="drop" className="h-8 w-6" />,
  <Bottle key="bottle" className="h-9 w-6" />,
  <Lash key="lash" className="h-7 w-10" />,
  <Brush key="brush" className="h-10 w-10" />,
  <Sparkle key="sparkle" className="h-6 w-6" />,
  <Lipstick key="lipstick" className="h-10 w-5" />,
];

export default function Curriculum() {
  return (
    <section id="curriculum" className="scroll-mt-20 bg-sand py-20 lg:py-28">
      <Container>
        <div data-reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <Eyebrow>What you&apos;ll learn</Eyebrow>
            <Heading className="mt-6 text-4xl sm:text-5xl lg:text-6xl">
              Skills, Practice <br className="hidden sm:block" />
              &amp; <Accent>Confidence</Accent>
            </Heading>
          </div>
          <p className="max-w-lg font-light leading-relaxed text-taupe sm:text-lg">
            From flawless skin prep to long-wear bridal looks, learn the professional techniques we use every day, with
            live demos, hands-on practice and personal guidance at every step.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          {/* Numbered modules */}
          <ol className="grid border-t border-wine/15 sm:grid-cols-2 sm:gap-x-12">
            {CURRICULUM.map(({ title, sub }, i) => (
              <li
                key={title}
                data-reveal
                style={{ "--reveal-delay": `${(i % 2) * 120}ms` } as CSSProperties}
                className="group flex items-start gap-5 border-b border-wine/15 py-7"
              >
                <span className="text-sm font-light tabular-nums text-coral">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <h3 className="text-lg font-normal text-wine transition-colors group-hover:text-coral sm:text-xl">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm font-light text-taupe">{sub}</p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center text-coral/70 transition-colors group-hover:animate-wiggle group-hover:text-coral">
                  {moduleIcons[i]}
                </span>
              </li>
            ))}
          </ol>

          {/* Hands-on card */}
          <div className="flex flex-col bg-wine p-8 text-ivory sm:p-10">
            <p className="text-[11px] uppercase tracking-[0.28em] text-peach">Hands-on learning</p>
            <p className="mt-6 text-7xl font-extralight leading-none sm:text-8xl">
              {PRACTICE}
              <span className="text-4xl text-peach">%</span>
            </p>
            <p className="mt-4 font-light text-ivory/75">Most of the class is spent practising, not watching.</p>

            {/* Thin progress rule */}
            <div className="mt-8 h-px w-full bg-ivory/20" aria-hidden="true">
              <div className="h-px bg-peach" style={{ width: `${PRACTICE}%` }} />
            </div>

            <ul className="mt-auto space-y-3 pt-10">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-center gap-3 text-sm font-light tracking-wide">
                  <span className="text-[10px] text-peach" aria-hidden="true">◆</span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
