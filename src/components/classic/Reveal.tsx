"use client";

import { useEffect } from "react";

// Fades up every [data-reveal] element as it scrolls into view.
// Content stays visible if JavaScript never runs: elements are only hidden once this mounts.
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");

    // Anything already on screen shows straight away (no flash on load)
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
    });
    root.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    items.forEach((el) => {
      if (!el.classList.contains("is-visible")) io.observe(el);
    });

    return () => {
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
