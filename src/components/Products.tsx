"use client";

import Image from "next/image";
import { useRef } from "react";

// PLACEHOLDER products — replace names/notes with the actual products used in the workshop,
// and add `image: "/products/xyz.webp"` (put the photo in /public/products/) to show a photo.
const products: { name: string; note: string; image?: string }[] = [
  { name: "Hydrating Primer", note: "Skin prep" },
  { name: "HD Foundation", note: "Flawless base" },
  { name: "Full-Coverage Concealer", note: "Correct & conceal" },
  { name: "Eyeshadow Palette", note: "Eye looks" },
  { name: "Long-Wear Lipstick", note: "Bridal lips" },
  { name: "Setting Spray", note: "All-day finish" },
];

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d={dir === "left" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
    </svg>
  );
}

export default function Products() {
  const track = useRef<HTMLUListElement>(null);

  function scroll(dir: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  const arrowClass =
    "absolute top-1/2 z-10 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-900/10 bg-white shadow-md transition-colors hover:bg-neutral-900 hover:text-white md:flex";

  return (
    <section id="products" className="py-16 text-neutral-900 md:py-24">
      <div className="mx-auto w-full max-w-[1920px] px-6 sm:px-10 lg:px-16 xl:px-28">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.15em] text-neutral-600 sm:text-base">/ In Our Kit</p>
          <h2 className="font-beautique mt-4 text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Products We Use in the Workshop
          </h2>
        </div>

        <div className="relative mt-12 md:mt-16 md:px-20">
          <button type="button" aria-label="Previous products" onClick={() => scroll(-1)} className={`${arrowClass} left-0`}>
            <Arrow dir="left" />
          </button>

          <ul
            ref={track}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {products.map(({ name, note, image }) => (
              <li
                key={name}
                className="w-[80%] shrink-0 snap-start rounded-3xl bg-cream p-3 sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-b from-white to-neutral-100">
                  {image ? (
                    <Image src={image} alt={name} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 80vw" className="object-cover" />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center text-sm uppercase tracking-[0.2em] text-neutral-400">
                      Product photo
                    </span>
                  )}
                </div>
                <div className="px-3 pb-3 pt-5">
                  <h3 className="text-xl">{name}</h3>
                  <p className="mt-1 text-neutral-600">{note}</p>
                </div>
              </li>
            ))}
          </ul>

          <button type="button" aria-label="Next products" onClick={() => scroll(1)} className={`${arrowClass} right-0`}>
            <Arrow dir="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
