"use client";

import { useState } from "react";
import { FAQS } from "./content";
import { Accent, Container, Eyebrow, Heading } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 border-t border-wine/10 py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>FAQ</Eyebrow>
          <Heading className="mt-6 text-4xl sm:text-5xl">
            Frequently Asked <Accent>Questions</Accent>
          </Heading>
          <p className="mt-6 max-w-sm font-light text-taupe">
            Still wondering about something? Call or message us and we&apos;ll be happy to help.
          </p>
        </div>

        <div className="border-t border-wine/15">
          {FAQS.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <div key={q} className="border-b border-wine/15">
                <h3>
                  <button
                    type="button"
                    id={`cfaq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`cfaq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center gap-5 py-7 text-left"
                  >
                    <span className="text-xs tabular-nums text-coral">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`flex-1 text-lg font-light transition-colors sm:text-xl ${isOpen ? "text-coral-deep" : "text-wine"}`}>
                      {q}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen ? "rotate-45 border-wine bg-wine text-ivory" : "border-wine/25 text-wine"
                      }`}
                      aria-hidden="true"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12 4v16M4 12h16" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`cfaq-a-${i}`}
                  role="region"
                  aria-labelledby={`cfaq-q-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-8 pl-9 font-light leading-relaxed text-taupe">{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
