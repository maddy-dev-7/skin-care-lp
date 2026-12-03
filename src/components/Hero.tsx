import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { Sparkle, SpinBadge } from "@/components/Motifs";

export default function Hero() {
  return (
    <section className="relative min-h-svh overflow-hidden bg-maroon text-cream">
      {/* Background image: full banner on desktop, upper part only on phones so the text sits below the face */}
      <div className="absolute inset-x-0 top-0 h-[62%] md:h-full">
        <Image
          src="/banner.jpg"
          alt="Model with a soft, glowing makeup look"
          fill
          preload
          sizes="(max-width: 767px) 150vw, 100vw"
          className="object-cover object-[60%_top]"
        />
      </div>
      {/* Soft shade so the white text stays readable */}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--maroon)_39%,transparent_72%)] from-maroon/30 via-maroon/10 to-transparent md:bg-gradient-to-t" />

      <Header />

      {/* Twinkling sparkles */}
      <div className="pointer-events-none absolute inset-0 z-10 text-cream" aria-hidden="true">
        <Sparkle className="absolute left-[8%] top-[22%] h-4 w-4 animate-twinkle" />
        <Sparkle className="absolute left-[46%] top-[30%] h-3 w-3 animate-twinkle [animation-delay:-1.2s]" />
        <Sparkle className="absolute right-[10%] top-[18%] h-5 w-5 animate-twinkle [animation-delay:-0.6s]" />
        <Sparkle className="absolute bottom-[38%] right-[34%] h-3 w-3 animate-twinkle [animation-delay:-1.8s]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-[1920px] flex-col justify-end gap-6 px-6 pb-8 pt-32 md:gap-10 md:pb-12 sm:px-10 md:flex-row md:items-end md:justify-between lg:px-16 xl:px-28">
        {/* Left */}
        <div className="flex flex-col gap-6 md:pb-16">
          <span className="flex w-fit items-center gap-2 rounded-full bg-cream/15 py-1.5 pl-1.5 pr-4 text-[13px] sm:gap-3 sm:pr-5 backdrop-blur-md sm:text-base">
            <span className="rounded-full bg-maroon px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-cream sm:px-4 sm:text-sm sm:tracking-[0.15em]">
              Upcoming
            </span>
            Makeup Workshop · 21–22 Nov 2026
          </span>

          <h1 className="font-beautique text-5xl leading-[1.05] sm:text-6xl lg:text-7xl xl:text-8xl">
            Master the
            <br />
            Art of
            <br />
            Makeup
          </h1>
        </div>

        {/* Right */}
        <div className="relative flex max-w-md flex-col gap-6 md:gap-10">
          {/* On phones the badge sits beside the heading instead of taking its own row */}
          <div className="absolute bottom-full right-0 mb-7 md:static md:mb-0">
            <SpinBadge id="hero-badge" className="h-20 w-20 sm:h-32 sm:w-32" />
          </div>
          <p className="font-lora text-base leading-relaxed md:text-lg text-cream/85 lg:text-xl">
            A hands-on, two-day makeup workshop by DSmakeoverartistry. Learn
            professional techniques for flawless bases, eye artistry and
            long-wear bridal looks, and leave ready to create stunning
            makeovers with confidence.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#"
              className="group flex w-fit items-center gap-4 rounded-full bg-cream py-2 pl-8 pr-2 text-lg text-maroon transition-colors hover:bg-cream/90"
            >
              Reserve your seat
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-cream transition-transform group-hover:rotate-45">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </Link>

            {/* <Link
              href="#"
              className="group flex w-fit items-center gap-4 rounded-full bg-cream py-2 pl-8 pr-2 text-lg text-maroon transition-colors hover:bg-cream/90"
            >
              Watch the hands-on training
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-cream">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                </svg>
              </span>
            </Link> */}
          </div>
        </div>
      </div>
    </section>
  );
}
