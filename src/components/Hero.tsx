import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { PowderBrush, Sparkle, SpinBadge } from "@/components/Motifs";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-maroon text-cream">
      {/* Background image */}
      <Image
        src="/banner.jpg"
        alt="Model with a soft, glowing makeup look"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[60%_top]"
      />
      {/* Soft shade so the white text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-maroon/50 via-maroon/10 to-transparent md:from-maroon/30" />

      <Header />

      {/* Twinkling sparkles */}
      <div className="pointer-events-none absolute inset-0 z-10 text-cream" aria-hidden="true">
        <Sparkle className="absolute left-[8%] top-[22%] h-4 w-4 animate-twinkle" />
        <Sparkle className="absolute left-[46%] top-[30%] h-3 w-3 animate-twinkle [animation-delay:-1.2s]" />
        <Sparkle className="absolute right-[10%] top-[18%] h-5 w-5 animate-twinkle [animation-delay:-0.6s]" />
        <Sparkle className="absolute bottom-[38%] right-[34%] h-3 w-3 animate-twinkle [animation-delay:-1.8s]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1920px] flex-col justify-end gap-10 px-6 pb-12 pt-32 sm:px-10 md:flex-row md:items-end md:justify-between lg:px-16 xl:px-28">
        {/* Left */}
        <div className="flex flex-col gap-6 md:pb-16">
          <span className="flex w-fit items-center gap-3 rounded-full bg-cream/15 py-1.5 pl-1.5 pr-5 text-sm backdrop-blur-md sm:text-base">
            <span className="rounded-full bg-maroon px-4 py-1 text-xs font-bold uppercase tracking-[0.15em] text-cream sm:text-sm">
              Upcoming
            </span>
            Makeup Workshop · 21–22 Nov 2026
          </span>

          <h1 className="font-beautique text-5xl leading-[1.05] sm:text-6xl lg:text-7xl xl:text-8xl">
            Master the
            <br />
            Art of{" "}
            {/* Pill with a makeup brush popping out of the top; the handle is cut off by the pill's lower edge */}
            <span
              aria-hidden="true"
              className="relative inline-block h-[0.7em] w-[1.5em] rounded-full bg-cream align-middle"
            >
              <span className="absolute inset-x-0 bottom-0 h-[0.95em] overflow-hidden rounded-b-[0.35em]">
                <PowderBrush className="block h-full w-full" />
              </span>
            </span>
            <br />
            Makeup
          </h1>
        </div>

        {/* Right */}
        <div className="flex max-w-md flex-col gap-10">
          <SpinBadge id="hero-badge" className="h-28 w-28 sm:h-32 sm:w-32" />
          <p className="font-lora text-lg leading-relaxed text-cream/85 lg:text-xl">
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
