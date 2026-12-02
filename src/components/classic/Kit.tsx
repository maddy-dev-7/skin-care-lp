import type { CSSProperties } from "react";
import Image from "next/image";
import { PRODUCTS } from "./content";
import { Accent, Container, Eyebrow, Heading } from "./ui";

export default function Kit() {
  return (
    <section className="py-20 lg:py-28">
      <Container className="max-w-[1680px]">
        <div data-reveal className="text-center">
          <Eyebrow center>In our kit</Eyebrow>
          <Heading className="mt-6 text-4xl sm:text-5xl">
            Products We Use in the <Accent>Workshop</Accent>
          </Heading>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:mt-16 2xl:grid-cols-6 2xl:gap-x-6">
          {PRODUCTS.map(({ name, note, image }, i) => (
            <li key={name} data-reveal style={{ "--reveal-delay": `${(i % 6) * 90}ms` } as CSSProperties} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border border-wine/10 bg-gradient-to-b from-sand to-blush/30">
                {image ? (
                  <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="(min-width: 1536px) 16vw, (min-width: 640px) 30vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-[0.28em] text-taupe/60">
                    Product photo
                  </span>
                )}
              </div>
              <div className="mt-5 flex items-baseline gap-3 border-b border-wine/15 pb-4">
                <span className="text-xs tabular-nums text-coral">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <h3 className="whitespace-nowrap text-sm text-wine sm:text-base">{name}</h3>
                  <p className="mt-0.5 whitespace-nowrap text-[10px] uppercase tracking-[0.16em] text-taupe sm:text-xs">{note}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
