"use client";

import { useState } from "react";
import { Brush, Lipstick, Sparkle } from "@/components/Motifs";

// Placeholder questions — replace with your own.
const faqs = [
  {
    q: "What will I learn in the makeup workshop?",
    a: "You'll learn skin prep, base and colour matching, eye makeup, contouring and long-wear bridal techniques, with live demos and hands-on practice.",
  },
  {
    q: "Do I need any prior makeup experience?",
    a: "No. The workshop is designed for beginners and aspiring artists alike. We start with the basics and build up to professional techniques.",
  },
  {
    q: "Will I receive a certificate?",
    a: "Yes. Every participant who completes the workshop receives a certificate of completion.",
  },
  {
    q: "How do I book bridal makeup?",
    a: "Tap “Reserve a Slot” and share your wedding date and location. We'll get back to you to confirm availability and discuss your look.",
  },
  {
    q: "Which products do you use?",
    a: "We use premium, skin-friendly professional brands suited to your skin type, and we can do a patch test beforehand if you have sensitive skin.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 text-maroon md:py-24">
      <div className="mx-auto grid w-full max-w-[1920px] gap-10 px-6 sm:px-10 md:grid-cols-[2fr_3fr] md:gap-16 lg:px-16 xl:px-28">
        {/* Left */}
        <div className="md:sticky md:top-24 md:self-start">
          <p className="text-sm uppercase tracking-[0.15em] text-maroon/70 sm:text-base">/ FAQ</p>
          <h2 className="font-beautique mt-6 text-4xl uppercase leading-[1.1] sm:text-5xl lg:text-6xl">
            Frequently Asked Questions.
          </h2>
          {/* Makeup kit: twirling brush, floating lipstick */}
          <div className="relative mt-10 hidden h-28 w-56 text-maroon md:block" aria-hidden="true">
            <Brush className="absolute left-0 top-2 h-20 w-20 animate-brush-twirl" />
            <Lipstick className="absolute left-28 top-0 h-20 w-10 animate-float text-maroon/70 [animation-delay:-2s]" />
            <Sparkle className="absolute left-20 top-0 h-3 w-3 animate-twinkle text-maroon/60" />
            <Sparkle className="absolute bottom-2 left-44 h-4 w-4 animate-twinkle text-maroon/60 [animation-delay:-1s]" />
          </div>
        </div>

        {/* Right: accordion */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <div
                key={q}
                className={`rounded-3xl border transition-colors duration-300 ${
                  isOpen ? "border-transparent bg-cream" : "border-maroon/10 bg-white"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left text-lg sm:px-10 sm:py-8 sm:text-xl"
                  >
                    {q}
                    <span className="relative h-5 w-5 shrink-0" aria-hidden="true">
                      <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-current" />
                      <span
                        className={`absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 bg-current transition-transform duration-300 ${
                          isOpen ? "scale-y-0" : ""
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                {/* Answer (grid-rows trick animates the height) */}
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl px-6 pb-8 leading-relaxed text-maroon/80 sm:px-10">
                      {a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
