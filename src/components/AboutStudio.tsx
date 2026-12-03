import Image from "next/image";
import Link from "next/link";
import LoopVideo from "@/components/LoopVideo";
import { Lipstick, Sparkle, SpinBadge } from "@/components/Motifs";
import RevealText from "@/components/RevealText";

const STATEMENT =
  "We believe great makeup begins with great technique. Our workshops give every artist the skills, confidence and hands-on practice to create flawless, long-lasting looks, from everyday glam to the big bridal day.";

export default function AboutStudio() {
  return (
    <section id="about-studio" className="overflow-x-clip py-16 text-maroon md:py-24">
      <div className="mx-auto grid w-full max-w-[1920px] gap-12 px-6 sm:px-10 md:grid-cols-[2fr_3fr] md:gap-10 lg:gap-16 lg:px-16 xl:px-28">
        {/* Left: tall looping reel from Instagram */}
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl md:aspect-auto md:h-full md:min-h-[640px]">
            <LoopVideo src="/instagram/reels/03-DdOf-CuhrKH.mp4" poster="/instagram/covers/03-DdOf-CuhrKH.jpg" className="absolute inset-0" />
          </div>
          {/* Spinning badge on the corner + floating lipstick */}
          <div className="absolute -bottom-6 -right-3 md:-right-10">
            <SpinBadge id="studio-badge" className="h-24 w-24 sm:h-36 sm:w-36" />
          </div>
          <Lipstick className="absolute left-4 top-10 h-16 w-8 animate-float text-cream drop-shadow sm:h-20 sm:w-10" />
          <Sparkle className="absolute left-14 top-5 h-4 w-4 animate-twinkle text-cream" />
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
              <p className="mt-4 leading-relaxed text-maroon/80">
                Whether you&apos;re a beginner or a working artist, learn the techniques behind every bridal and occasion
                look, and leave ready to create them on your own.
              </p>
              <Link
                href="#register"
                className="group mt-8 flex w-fit items-center gap-3 rounded-full bg-maroon py-2 pl-6 pr-2 text-lg text-cream transition-colors hover:bg-maroon/90"
              >
                Join the Workshop
                <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-cream text-maroon transition-transform group-hover:rotate-45">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </Link>
            </div>

            <div className="relative aspect-square overflow-hidden rounded-3xl bg-cream sm:aspect-auto sm:min-h-[340px]">
              <Image
                src="/instagram/covers/05-Dgaexq5T65t.jpg"
                alt="Smoky eye bridal look with layered gold jewellery"
                fill
                sizes="(min-width: 768px) 30vw, 100vw"
                className="object-cover object-[center_30%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
