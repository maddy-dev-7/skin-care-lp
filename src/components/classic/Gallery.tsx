import type { CSSProperties } from "react";
import Image from "next/image";
import { GALLERY, GALLERY_TEXT } from "./content";
import { Accent, Button, Container, Eyebrow, Heading } from "./ui";

// First photo is the large feature: full width on mobile, 2×2 on desktop; the other four fill around it.
const spans = ["col-span-2 lg:row-span-2", "", "", "", ""];

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-wine-night py-20 text-ivory lg:py-28">
      <Container>
        <div data-reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <Eyebrow light>Gallery</Eyebrow>
            <Heading light className="mt-6 text-4xl sm:text-5xl lg:text-6xl">
              Moments <br className="hidden sm:block" />
              from the <Accent>Floor</Accent>
            </Heading>
          </div>
          <div>
            <p className="max-w-lg font-light leading-relaxed text-ivory/70">{GALLERY_TEXT}</p>
            <Button href="#register" variant="ivory" className="mt-8">
              Join the next workshop
            </Button>
          </div>
        </div>

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-4 lg:mt-16 lg:grid-cols-4">
          {GALLERY.map(({ src, alt }, i) => (
            <figure key={i} data-reveal style={{ "--reveal-delay": `${i * 100}ms` } as CSSProperties} className={`group relative overflow-hidden ${spans[i]}`}>
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-wine-night/90 to-transparent p-5 text-[10px] uppercase tracking-[0.28em] transition-transform duration-500 group-hover:translate-y-0">
                {alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
