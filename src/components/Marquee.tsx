import Image from "next/image";

const TEXT = "Bridal Makeup";
const REPEAT = 4; // items per half; the list is rendered twice for a seamless loop

function Items({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {Array.from({ length: REPEAT }).map((_, i) => (
        <div key={i} className="flex shrink-0 items-center">
          <span className="font-beautique whitespace-nowrap px-8 text-5xl sm:px-12 sm:text-6xl lg:text-7xl">
            {TEXT}
          </span>
          <Image
            src="/logo.webp"
            alt={hidden || i > 0 ? "" : "DSmakeoverartistry logo"}
            width={120}
            height={120}
            className="h-20 w-20 shrink-0 object-contain sm:h-28 sm:w-28"
          />
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="overflow-hidden py-16 text-neutral-900 md:py-24">
      <div className="-mx-[5%] w-[110%] -rotate-2">
        <div className="flex w-max animate-marquee">
          <Items />
          <Items hidden />
        </div>
      </div>
    </section>
  );
}
