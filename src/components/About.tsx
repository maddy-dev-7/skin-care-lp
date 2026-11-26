import Image from "next/image";
import RevealText from "@/components/RevealText";

const ABOUT_TEXT =
  "DSmakeoverartistry is a professional makeup studio specialising in bridal and occasion makeup. Through our hands-on workshops, we share the techniques, tools and little secrets behind every flawless look, so you can create beautiful makeovers with confidence, whether for yourself or your future clients.";

const stats = [
  { value: "500+", label: "Brides Styled" },
  { value: "50+", label: "Workshops Held" },
  { value: "10+", label: "Years of Experience" },
];

export default function About() {
  return (
    <section id="about" className="py-16 text-neutral-900 md:py-24">
      <div className="mx-auto grid w-full max-w-[1920px] gap-12 px-6 sm:px-10 md:grid-cols-[auto_1fr] md:gap-12 lg:gap-24 lg:px-16 xl:px-28">
        {/* Left: tag + image */}
        <div className="flex flex-col justify-between gap-10">
          <span className="w-fit rounded-full border border-neutral-900 px-6 py-2 text-sm uppercase tracking-[0.15em] sm:text-base">
            About the Founder
          </span>

          {/* On desktop the photo is a fixed 470px tall */}
          <div className="relative aspect-[4/5] w-full max-w-xl shrink-0 overflow-hidden rounded-3xl bg-cream md:aspect-auto md:max-w-none md:h-[470px] md:w-[340px] lg:w-[450px]">
            <Image
              src="/founder.jpeg"
              alt="Founder of DSmakeoverartistry"
              fill
              sizes="(min-width: 1024px) 450px, (min-width: 768px) 340px, 100vw"
              className="!h-full !w-full !max-w-none object-cover object-[50%_70%] md:object-[50%_60%]"
            />
          </div>
        </div>

        {/* Right: text + stats */}
        <div className="flex flex-col justify-between gap-12">
          <RevealText
            text={ABOUT_TEXT}
            className="text-xl leading-snug sm:text-[26px] lg:text-[32px] lg:leading-snug"
          />

          <div className="grid grid-cols-3">
            {stats.map(({ value, label }) => (
              <div key={label} className="border-l border-neutral-900/20 pl-4 sm:pl-6">
                <p className="font-beautique text-4xl sm:text-6xl lg:text-7xl">{value}</p>
                <p className="mt-6 text-sm text-neutral-600 sm:mt-10 sm:text-base">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
