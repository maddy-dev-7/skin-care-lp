import Image from "next/image";
import { ABOUT_TEXT, STATS, TAGLINE } from "./content";
import { Accent, Container, Eyebrow, Heading } from "./ui";

export default function Founder() {
  return (
    <section id="founder" className="scroll-mt-20 bg-sand py-20 lg:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        {/* Portrait in a double arch frame */}
        <div data-reveal className="relative mx-auto w-full max-w-[420px]">
          <div className="rounded-t-full border border-wine/25 p-3 sm:p-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
              <Image
                src="/founder.jpeg"
                alt="Founder of DSmakeoverartistry"
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover object-[50%_60%]"
              />
            </div>
          </div>
          <p className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-wine px-6 py-2.5 text-[10px] uppercase tracking-[0.28em] text-ivory">
            Founder &amp; Lead Artist
          </p>
        </div>

        <div>
          <Eyebrow>About the founder</Eyebrow>
          <Heading className="mt-6 text-4xl sm:text-5xl">
            The Hands Behind <br className="hidden sm:block" />
            <Accent>Every Look</Accent>
          </Heading>
          <p className="mt-8 text-lg font-light leading-relaxed text-taupe sm:text-xl sm:leading-relaxed">{ABOUT_TEXT}</p>
          <p className="mt-6 text-sm italic text-coral-deep">&ldquo;{TAGLINE}&rdquo;</p>

          <dl className="mt-12 grid grid-cols-3 gap-3 sm:gap-5">
            {STATS.map(({ value, label }) => (
              <div key={label} className="border border-wine/15 bg-ivory px-3 py-6 text-center sm:px-5">
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl font-extralight text-wine sm:text-4xl">{value}</dd>
                <dd className="mt-2 text-[9px] uppercase tracking-[0.2em] text-taupe sm:text-[10px]">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
