"use client";

import Link from "next/link";
import { useRef, useState } from "react";

// Add your videos to public/reels/ and set `src` (e.g. "/reels/bridal-look.mp4").
// Until a src is set, the card shows a placeholder.
const reels: { label: string; src?: string; poster?: string }[] = [
  { label: "Flawless Base" },
  { label: "Eye Artistry" },
  { label: "Bridal Look" },
  { label: "Contour & Glow" },
  { label: "Bridal Hairstyling" },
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

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div
      className={`relative h-[360px] w-[250px] shrink-0 snap-center overflow-hidden rounded-3xl border-4 border-white bg-neutral-800 shadow-xl shadow-neutral-900/10 ${size}`}
    >
      {src ? (
        <video
          ref={video}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f3cdb8] via-[#e8a98f] to-[#b97e63]">
          <span className="text-sm uppercase tracking-[0.2em] text-white/80">Video</span>
        </div>
      )}

      <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-1.5 text-sm text-neutral-900">
        {label}
      </span>

      {src && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pause ${label}` : `Play ${label}`}
          className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-neutral-900/80 text-white backdrop-blur transition-colors hover:bg-neutral-900"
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
    <section id="reels" className="overflow-hidden py-16 text-neutral-900 md:py-24">
      {/* Tag */}
      <div className="flex justify-center">
        <span className="flex items-center gap-3 rounded-full bg-cream px-5 py-2 text-sm uppercase tracking-[0.15em] sm:text-base">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e8705a]" aria-hidden="true" />
          Workshop Reels
        </span>
      </div>

      {/* Panel */}
      <div className="relative mx-auto mt-12 max-w-[1000px] rounded-[2.5rem] bg-cream px-0 py-12 sm:mx-6 md:py-16 lg:mx-auto">
        {/* Decorative play badges */}
        <span className="absolute left-10 top-10 hidden h-20 w-20 items-center justify-center rounded-full bg-white text-[#e8705a] lg:flex" aria-hidden="true">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-current">
            <PlayIcon className="ml-0.5 h-5 w-5" />
          </span>
        </span>
        <span className="absolute bottom-10 right-12 hidden h-24 w-24 items-center justify-center rounded-full bg-white text-[#e8705a] lg:flex" aria-hidden="true">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-current">
            <PlayIcon className="ml-0.5 h-6 w-6" />
          </span>
        </span>

        {/* Heading + stat */}
        <div className="px-6 text-center">
          <h2 className="font-beautique text-4xl leading-tight sm:text-5xl">
            See What You&apos;ll Create
          </h2>
          <p className="mx-auto mt-6 flex w-fit flex-wrap items-center justify-center gap-3 rounded-full border border-neutral-900/10 bg-white py-1.5 pl-1.5 pr-5 text-sm sm:text-base">
            <span className="rounded-full bg-[#e8705a] px-3 py-1 font-bold text-white">500+</span>
            looks created by students in our workshops
          </p>
        </div>

        {/* Reels row: swipeable on mobile, overflowing the panel on desktop */}
        <div className="mt-12 flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-6 pb-4 lg:relative lg:left-1/2 lg:w-max lg:-translate-x-1/2 lg:overflow-visible lg:px-0 lg:pb-0">
          {reels.map((reel, i) => (
            <ReelCard key={reel.label} {...reel} size={sizes[i]} />
          ))}
        </div>

        {/* Button */}
        <div className="mt-12 flex justify-center px-6">
          <Link
            href="#"
            className="group flex w-fit items-center gap-4 rounded-full bg-neutral-900 py-2 pl-8 pr-2 text-lg text-white transition-colors hover:bg-neutral-700"
          >
            View Student Transformations
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-neutral-900 transition-transform group-hover:rotate-45">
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
