"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** True when the visitor is on a slow connection or has data saver on: videos then wait for a tap (or stay a photo). */
export function isSlowConnection() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return Boolean(c?.saveData || (c?.effectiveType && c.effectiveType !== "4g"));
}

/**
 * Muted, looping background video that only loads and plays while on screen.
 * A lazy, resized `poster` sits behind it and stays visible until the video starts
 * (and for reduced-motion or slow-connection visitors).
 */
export default function LoopVideo({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || isSlowConnection()) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`h-full w-full ${className}`} aria-hidden="true">
      <Image src={poster} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
      <video ref={ref} src={src} preload="none" muted loop playsInline className="absolute inset-0 h-full w-full object-cover" />
    </div>
  );
}
