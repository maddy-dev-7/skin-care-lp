import type { CSSProperties } from "react";
import { TESTIMONIALS } from "./content";
import { Accent, Container, Eyebrow, Heading, Ornament } from "./ui";

export default function Stories() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div data-reveal className="text-center">
          <Eyebrow center>Student stories</Eyebrow>
          <Heading className="mt-6 text-4xl sm:text-5xl">
            Learned, Loved &amp; <Accent>Trusted</Accent>
          </Heading>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-10">
          {TESTIMONIALS.map(({ quote, name, role }, i) => (
            <figure key={i} data-reveal style={{ "--reveal-delay": `${i * 150}ms` } as CSSProperties} className="relative flex flex-col border border-wine/15 bg-white/50 p-8 sm:p-12">
              {/* Corner accents */}
              <span className="absolute left-3 top-3 h-5 w-5 border-l border-t border-coral" aria-hidden="true" />
              <span className="absolute bottom-3 right-3 h-5 w-5 border-b border-r border-coral" aria-hidden="true" />

              <span className="text-6xl font-extralight leading-none text-coral" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-lg font-light leading-relaxed text-ink/80 sm:text-xl">
                {quote}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sand text-sm text-wine" aria-hidden="true">
                  {name.charAt(0)}
                </span>
                <span>
                  <span className="block text-wine">{name}</span>
                  <span className="block text-[10px] uppercase tracking-[0.28em] text-taupe">{role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <Ornament className="mt-16" />
      </Container>
    </section>
  );
}
