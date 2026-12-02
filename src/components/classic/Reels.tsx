import { REELS } from "./content";
import { Accent, Button, Container, Eyebrow, Heading } from "./ui";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-0.5 h-4 w-4">
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

export default function Reels() {
  return (
    <section id="reels" className="overflow-hidden py-20 lg:py-28">
      <Container>
        <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Workshop reels</Eyebrow>
            <Heading className="mt-6 text-4xl sm:text-5xl">
              See What You&apos;ll <Accent>Create</Accent>
            </Heading>
          </div>
          <p className="text-sm font-light text-taupe">
            <span className="mr-2 text-2xl font-extralight text-wine">500+</span>
            looks created by students in our workshops
          </p>
        </div>
      </Container>

      {/* Swipeable on small screens, five across on desktop */}
      <div className="mx-auto mt-12 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:px-8 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-12 [&::-webkit-scrollbar]:hidden">
        {REELS.map(({ label, src, poster }, i) => (
          <div
            key={label}
            className={`relative aspect-[9/16] w-[62%] shrink-0 snap-center overflow-hidden rounded-t-full bg-wine sm:w-[38%] lg:w-auto ${
              i % 2 === 1 ? "lg:translate-y-10" : ""
            }`}
          >
            {src ? (
              <video src={src} poster={poster} autoPlay muted loop playsInline className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full bg-gradient-to-b from-blush/70 via-peach/60 to-wine" />
            )}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-wine-night/80 to-transparent p-4 pt-16 text-ivory">
              <span className="text-[10px] uppercase tracking-[0.2em]">{label}</span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/60">
                <PlayIcon />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 flex justify-center px-4 lg:mt-24">
        <Button href="https://www.instagram.com/dsmakeoverartistry" variant="outline">
          View student transformations
        </Button>
      </div>
    </section>
  );
}
