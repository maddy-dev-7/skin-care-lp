import type { ComponentType } from "react";
import { Brush, Compact, Lash, Lipstick, Mascara, Sparkle } from "./icons";

const items: { word: string; Icon: ComponentType<{ className?: string }>; size: string }[] = [
  { word: "Flawless Base", Icon: Compact, size: "h-8 w-8" },
  { word: "Eye Artistry", Icon: Lash, size: "h-7 w-10" },
  { word: "Bridal Glam", Icon: Lipstick, size: "h-10 w-5" },
  { word: "Contour & Glow", Icon: Brush, size: "h-10 w-10" },
  { word: "HD Makeup", Icon: Sparkle, size: "h-5 w-5" },
  { word: "Lashes & Liner", Icon: Mascara, size: "h-10 w-10" },
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map(({ word, Icon, size }) => (
        <li key={word} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-8 text-xl font-extralight uppercase tracking-[0.18em] text-wine sm:px-10 sm:text-2xl">
            {word}
          </span>
          <Icon className={`${size} shrink-0 text-coral`} />
        </li>
      ))}
    </ul>
  );
}

export default function MakeupStrip() {
  return (
    <div className="overflow-hidden border-y border-wine/10 bg-sand py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
