import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/RevealText";

const STATEMENT =
  "We believe great makeup begins with great technique. Our workshops give every artist the skills, confidence and hands-on practice to create flawless, long-lasting looks, from everyday glam to the big bridal day.";

export default function AboutStudio() {
  return (
    <section id="about-studio" className="py-16 text-neutral-900 md:py-24">
      <div className="mx-auto grid w-full max-w-[1920px] gap-6 px-6 sm:px-10 md:grid-cols-[2fr_3fr] md:gap-10 lg:gap-16 lg:px-16 xl:px-28">
        {/* Left: tall image (PLACEHOLDER photo) */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl md:aspect-auto md:min-h-[640px]">
          <Image
            src="/banner.jpg"
            alt="Bridal makeup look by DSmakeoverartistry"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Right: statement + cards */}
        <div className="flex flex-col justify-between gap-10 md:gap-14">
          <RevealText
            text={STATEMENT}
            className="indent-16 text-2xl leading-snug sm:indent-24 sm:text-3xl lg:indent-40 lg:text-4xl lg:leading-snug"
          />

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col justify-end rounded-3xl bg-cream p-8 sm:p-10">
              <h3 className="font-beautique text-2xl sm:text-3xl">Artistry Begins With You</h3>
              <p className="mt-4 leading-relaxed text-neutral-700">
                Whether you&apos;re a beginner or a working artist, learn the techniques behind every bridal and occasion
                look, and leave ready to create them on your own.
              </p>
              <Link
                href="#register"
                className="group mt-8 flex w-fit items-center gap-3 rounded-full bg-neutral-900 py-2 pl-6 pr-2 text-lg text-white transition-colors hover:bg-neutral-700"
              >
                Join the Workshop
                <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-neutral-900 transition-transform group-hover:rotate-45">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </Link>
            </div>

            {/* PLACEHOLDER photo */}
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-cream sm:aspect-auto sm:min-h-[340px]">
              <Image
                src="/about-us.webp"
                alt="Close-up of flawless, natural makeup"
                fill
                sizes="(min-width: 768px) 30vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
