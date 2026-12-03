import Image from "next/image";
import LoopVideo from "@/components/LoopVideo";

// SAMPLE CONTENT — replace with real student feedback (with their permission) before going live.
// Photo cards take an `image`, or a looping `video` + `poster` (media in public/instagram).
type Card =
  | { type: "quote"; quote: string; name: string; role: string }
  | { type: "photo"; image?: string; video?: string; poster?: string; alt: string };

const cards: Card[] = [
  {
    type: "quote",
    quote:
      "Sample review: describe what the student learned, how confident they felt after the workshop, and the look they loved creating most.",
    name: "Poomeni",
    role: "Workshop Student",
  },
  { type: "photo", video: "/instagram/reels/06-DgXhpnKzrIJ.mp4", poster: "/instagram/covers/06-DgXhpnKzrIJ.jpg", alt: "Happy bride in a lilac lehenga" },
  {
    type: "quote",
    quote:
      "Sample review: a second student's experience, such as the hands-on practice, personal guidance, or how they now use these skills with clients.",
    name: "Anjana",
    role: "Workshop Student",
  },
  { type: "photo", video: "/instagram/reels/08-DgUUvC9Tb55.mp4", poster: "/instagram/covers/08-DgUUvC9Tb55.jpg", alt: "Bride in a red silk saree" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 text-maroon md:py-24">
      <div className="mx-auto w-full max-w-[1920px] px-6 sm:px-10 lg:px-16 xl:px-28">
        {/* Header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.15em] text-maroon/70 sm:text-base">
              Student stories
            </p>
            <h2 className="font-beautique mt-4 text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Learned, Loved &amp; Trusted
            </h2>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) =>
            card.type === "quote" ? (
              <figure key={i} className="flex flex-col rounded-3xl bg-cream p-8 lg:min-h-[480px]">
                <svg viewBox="0 0 48 40" className="h-10 w-12 text-maroon" fill="currentColor" aria-hidden="true">
                  <path d="M0 40V22C0 10 6 2 18 0l2 6c-6 2-9 6-9 12h9v22H0Zm28 0V22c0-12 6-20 18-22l2 6c-6 2-9 6-9 12h9v22H28Z" />
                </svg>
                <blockquote className="mt-8 flex-1 text-lg leading-relaxed text-maroon/80">
                  &ldquo;{card.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 border-t border-maroon/15 pt-6">
                  <p className="font-beautique text-2xl">{card.name}</p>
                  <p className="mt-1 text-sm text-maroon/70">{card.role}</p>
                </figcaption>
              </figure>
            ) : (
              <div key={i} className="relative min-h-[400px] overflow-hidden rounded-3xl lg:min-h-[480px]">
                {card.video && card.poster ? (
                  <LoopVideo src={card.video} poster={card.poster} className="absolute inset-0" />
                ) : card.image ? (
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cream via-maroon/40 to-maroon">
                    <span className="text-sm uppercase tracking-[0.2em] text-cream/80">Photo</span>
                  </div>
                )}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
