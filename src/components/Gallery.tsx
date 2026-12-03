import Image from "next/image";
import Link from "next/link";

// Looks by DSmakeoverartistry, from the studio's Instagram (public/instagram/covers).
const leftPhotos = [
  { src: "/instagram/covers/03-DdOf-CuhrKH.jpg", alt: "Bride in a green and gold silk saree with soft glam makeup" },
  { src: "/instagram/covers/04-DgcwX-1zxkh.jpg", alt: "Smiling bride in a red half-saree with temple jewellery" },
  { src: "/instagram/covers/07-DgWSGDsTQrO.jpg", alt: "Bride in a blue and pink silk saree with glowing skin" },
  { src: "/instagram/covers/10-DgL5rwRBjSa.jpg", alt: "Festive look with winged liner, holding a lit diya" },
];
const rightPhotos = [
  { src: "/instagram/covers/02-DeD71H-MUlR.jpg", alt: "Bridal portrait with kundan jewellery and warm-toned makeup" },
  { src: "/instagram/covers/01-DeRXpvGMGYR.jpg", alt: "Close-up of a soft glam bridal look with defined lashes" },
  { src: "/instagram/covers/06-DgXhpnKzrIJ.jpg", alt: "Happy bride in a lilac lehenga with soft, dewy makeup" },
  { src: "/instagram/covers/08-DgUUvC9Tb55.jpg", alt: "Bride in a red silk saree with a braided hairstyle" },
];

function Column({ photos, direction }: { photos: typeof leftPhotos; direction: "down" | "up" }) {
  // Two copies so the loop is seamless (animation moves exactly 50%)
  const loop = [...photos, ...photos];
  return (
    <div className="h-full overflow-hidden">
      <div
        className={`flex flex-col gap-4 pb-4 sm:gap-5 sm:pb-5 ${direction === "down" ? "animate-scroll-down" : "animate-scroll-up"}`}
      >
        {loop.map((p, i) => (
          <div
            key={i}
            className="relative aspect-[3/4] w-full shrink-0 overflow-hidden rounded-3xl"
            aria-hidden={i >= photos.length || undefined}
          >
            <Image src={p.src} alt={i >= photos.length ? "" : p.alt} fill sizes="(min-width: 1024px) 25vw, 45vw" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 text-maroon md:py-24">
      <div className="mx-auto w-full max-w-[1920px] px-6 sm:px-10 lg:px-16 xl:px-28">
        <div className="grid grid-cols-2 items-center gap-4 sm:gap-6 lg:grid-cols-[1fr_1.2fr_1fr] lg:gap-12">
          {/* Centre text (first on mobile) */}
          <div className="col-span-2 mb-6 flex flex-col items-center text-center lg:order-2 lg:col-span-1 lg:mb-0">
            <p className="text-sm uppercase tracking-[0.15em] text-maroon/70 sm:text-base">/ Gallery</p>
            <h2 className="font-beautique mt-6 text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
              Moments from the Floor
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-maroon/80 sm:text-lg">
              A glimpse inside our workshops: live demos, hands-on practice and the proud moment every student finishes
              their first full look. Real artists, real brushes, real transformations, all captured right here in our
              Chennai studio.
            </p>
            <Link
              href="#register"
              className="group mt-8 flex w-fit items-center gap-3 rounded-full bg-maroon py-2 pl-6 pr-2 text-lg text-cream transition-colors hover:bg-maroon/90"
            >
              Join the Next Workshop
              <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-cream text-maroon transition-transform group-hover:rotate-45">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Sliding photo columns, faded at top & bottom */}
          <div className="h-[480px] [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] sm:h-[640px] lg:order-1 lg:h-[760px]">
            <Column photos={leftPhotos} direction="down" />
          </div>
          <div className="h-[480px] [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] sm:h-[640px] lg:order-3 lg:h-[760px]">
            <Column photos={rightPhotos} direction="up" />
          </div>
        </div>
      </div>
    </section>
  );
}
