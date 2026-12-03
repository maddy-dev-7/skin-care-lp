"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { isSlowConnection } from "@/components/LoopVideo";

// Reels from the studio's Instagram (public/instagram). The middle card is the largest.
// Cards without a `src` show a placeholder.
const reels: { label: string; src?: string; poster?: string }[] = [
  { label: "Flawless Base", src: "/instagram/reels/01-DeRXpvGMGYR.mp4", poster: "/instagram/covers/01-DeRXpvGMGYR.jpg" },
  { label: "Eye Artistry", src: "/instagram/reels/05-Dgaexq5T65t.mp4", poster: "/instagram/covers/05-Dgaexq5T65t.jpg" },
  { label: "The Workshop", src: "/instagram/reels/09-DgNW7xoTC5Z.mp4", poster: "/instagram/covers/09-DgNW7xoTC5Z.jpg" },
  { label: "Bridal Look", src: "/instagram/reels/02-DeD71H-MUlR.mp4", poster: "/instagram/covers/02-DeD71H-MUlR.jpg" },
  { label: "Festive Glow", src: "/instagram/reels/10-DgL5rwRBjSa.mp4", poster: "/instagram/covers/10-DgL5rwRBjSa.jpg" },
];

// Card sizes from the outside in: small → medium → large (centre)
const sizes = [
  "lg:h-[300px] lg:w-[215px]",
  "lg:h-[340px] lg:w-[265px]",
  "lg:h-[390px] lg:w-[300px]",
  "lg:h-[340px] lg:w-[265px]",
  "lg:h-[300px] lg:w-[215px]",
];

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

function ReelCard({ label, src, poster, size }: { label: string; src?: string; poster?: string; size: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const paused = useRef(false); // true once the visitor pauses this reel
  const started = useRef(false); // true once the reel has been on screen

  // Only load and play while the card is on screen
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Slow connection: show the cover and let the visitor press play
        if (entry.isIntersecting && !started.current && isSlowConnection()) {
          paused.current = true;
          setPlaying(false);
        }
        if (entry.isIntersecting) started.current = true;
        if (entry.isIntersecting && !paused.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      paused.current = false;
      v.play();
      setPlaying(true);
    } else {
      paused.current = true;
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div
      className={`relative h-[360px] w-[250px] shrink-0 snap-center overflow-hidden rounded-3xl border-4 border-cream bg-maroon shadow-xl shadow-maroon/10 ${size}`}
    >
      {src ? (
        <>
          {poster && <Image src={poster} alt="" fill sizes="300px" className="object-cover" />}
          <video
            ref={video}
            src={src}
            preload="none"
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />
        </>
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cream via-maroon/40 to-maroon">
          <span className="text-sm uppercase tracking-[0.2em] text-cream/80">Video</span>
        </div>
      )}

      <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-1.5 text-sm text-maroon">
        {label}
      </span>

      {src && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pause ${label}` : `Play ${label}`}
          className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-maroon/80 text-cream backdrop-blur transition-colors hover:bg-maroon"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
            </svg>
          ) : (
            <PlayIcon className="ml-0.5 h-4 w-4" />
          )}
        </button>
      )}
    </div>
  );
}

export default function Reels() {
  return (
    <section id="reels" className="overflow-hidden py-16 text-maroon md:py-24">
      {/* Tag */}
      <div className="flex justify-center">
        <span className="flex items-center gap-3 rounded-full bg-cream px-5 py-2 text-sm uppercase tracking-[0.15em] sm:text-base">
          <span className="h-2.5 w-2.5 rounded-full bg-maroon" aria-hidden="true" />
          Workshop Reels
        </span>
      </div>

      {/* Panel */}
      <div className="relative mx-auto mt-12 max-w-[1000px] rounded-[2.5rem] bg-cream px-0 py-12 sm:mx-6 md:py-16 lg:mx-auto">
        {/* Decorative play badges */}
        <span className="absolute left-10 top-10 hidden h-20 w-20 items-center justify-center rounded-full bg-white text-maroon lg:flex" aria-hidden="true">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-current">
            <PlayIcon className="ml-0.5 h-5 w-5" />
          </span>
        </span>
        <span className="absolute bottom-10 right-12 hidden h-24 w-24 items-center justify-center rounded-full bg-white text-maroon lg:flex" aria-hidden="true">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-current">
            <PlayIcon className="ml-0.5 h-6 w-6" />
          </span>
        </span>

        {/* Heading + stat */}
        <div className="px-6 text-center">
          <h2 className="font-beautique text-4xl leading-tight sm:text-5xl">
            See What You&apos;ll Create
          </h2>
          <p className="mx-auto mt-6 flex w-fit items-center justify-center gap-2 rounded-full border border-maroon/10 bg-white py-1.5 pl-1.5 pr-4 text-xs sm:gap-3 sm:pr-5 sm:text-base">
            <span className="rounded-full bg-maroon px-3 py-1 font-bold text-cream">500+</span>
            looks created by students in our workshops
          </p>
        </div>

        {/* Reels row: swipeable on mobile, overflowing the panel on desktop */}
        <div className="mt-12 flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] lg:relative [&::-webkit-scrollbar]:hidden lg:left-1/2 lg:w-max lg:-translate-x-1/2 lg:overflow-visible lg:px-0 lg:pb-0">
          {reels.map((reel, i) => (
            <ReelCard key={reel.label} {...reel} size={sizes[i]} />
          ))}
        </div>

        {/* Button */}
        <div className="mt-12 flex justify-center px-6">
          <Link
            href="#"
            className="group flex w-fit items-center gap-3 rounded-full bg-maroon py-2 pl-6 pr-2 text-base sm:gap-4 sm:pl-8 sm:text-lg text-cream transition-colors hover:bg-maroon/90"
          >
            View Student Transformations
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream text-maroon transition-transform group-hover:rotate-45">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
