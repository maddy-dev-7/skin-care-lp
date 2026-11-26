import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-neutral-800 text-white">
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent md:from-black/30" />

      <Header />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1920px] flex-col justify-end gap-10 px-6 pb-12 pt-32 sm:px-10 md:flex-row md:items-end md:justify-between lg:px-16 xl:px-28">
        {/* Left */}
        <div className="flex flex-col gap-6 md:pb-16">
          <span className="flex w-fit items-center gap-3 rounded-full bg-white/15 py-1.5 pl-1.5 pr-5 text-sm backdrop-blur-md sm:text-base">
            <span className="rounded-full bg-[#e8705a] px-4 py-1 text-xs font-bold uppercase tracking-[0.15em] text-white sm:text-sm">
              Upcoming
            </span>
            Makeup Workshop · 21–22 Nov 2026
          </span>

          <h1 className="font-beautique text-5xl leading-[1.05] sm:text-6xl lg:text-7xl xl:text-8xl">
            Master the
            <br />
            Art of{" "}
            {/* Product pill — swap the gradient for a product image later */}
            <span
              aria-hidden="true"
              className="inline-block h-[0.7em] w-[1.5em] rounded-full bg-white align-middle"
            >
              <span className="mx-auto mt-[0.12em] block h-[0.46em] w-[0.9em] rounded-full bg-gradient-to-r from-[#f3a98a] to-[#d9744f]" />
            </span>
            <br />
            Makeup
          </h1>
        </div>

        {/* Right */}
        <div className="flex max-w-md flex-col gap-10">
          <p className="font-lora text-lg leading-relaxed text-white/85 lg:text-xl">
            A hands-on, two-day makeup workshop by DSmakeoverartistry. Learn
            professional techniques for flawless bases, eye artistry and
            long-wear bridal looks, and leave ready to create stunning
            makeovers with confidence.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#"
              className="group flex w-fit items-center gap-4 rounded-full bg-white py-2 pl-8 pr-2 text-lg text-neutral-900 transition-colors hover:bg-white/90"
            >
              Reserve your seat
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-800 text-white transition-transform group-hover:rotate-45">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </Link>

            {/* <Link
              href="#"
              className="group flex w-fit items-center gap-4 rounded-full bg-white py-2 pl-8 pr-2 text-lg text-neutral-900 transition-colors hover:bg-white/90"
            >
              Watch the hands-on training
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-800 text-white">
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
