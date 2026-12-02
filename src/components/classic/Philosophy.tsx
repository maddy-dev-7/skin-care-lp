import Image from "next/image";
import { STATEMENT } from "./content";
import { Button, Container, Eyebrow, Ornament } from "./ui";

export default function Philosophy() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div data-reveal className="mx-auto max-w-4xl text-center">
          <Eyebrow center>Our philosophy</Eyebrow>
          <blockquote className="mt-10 text-2xl font-light leading-snug text-wine sm:text-3xl lg:text-[40px] lg:leading-[1.3]">
            &ldquo;{STATEMENT}&rdquo;
          </blockquote>
          <Ornament className="mt-12" />
        </div>

        <div data-reveal className="mt-16 grid gap-6 md:grid-cols-[1fr_1.2fr_1fr] md:items-end lg:mt-20 lg:gap-10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-blush/40">
            <Image
              src="/about-us.webp"
              alt="Close-up of flawless, natural makeup"
              fill
              sizes="(min-width: 768px) 30vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col items-center border border-wine/15 bg-sand px-8 py-12 text-center sm:px-12 md:py-16">
            <h3 className="text-2xl font-light text-wine sm:text-3xl">Artistry Begins With You</h3>
            <span className="mt-5 h-px w-12 bg-coral" aria-hidden="true" />
            <p className="mt-5 font-light leading-relaxed text-taupe">
              Whether you&apos;re a beginner or a working artist, learn the techniques behind every bridal and occasion
              look, and leave ready to create them on your own.
            </p>
            <Button href="#register" className="mt-8">
              Join the workshop
            </Button>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
            <Image
              src="/banner.jpg"
              alt="Bridal makeup look by DSmakeoverartistry"
              fill
              sizes="(min-width: 768px) 30vw, 100vw"
              className="object-cover object-[65%_center]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
