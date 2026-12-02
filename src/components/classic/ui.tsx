import Link from "next/link";
import type { ReactNode } from "react";
import { Brush, Sparkle } from "./icons";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

/** Small, wide-tracked uppercase label with a hairline in front. */
export function Eyebrow({ children, light = false, center = false }: { children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <p
      className={`flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.28em] sm:text-xs ${
        light ? "text-peach" : "text-coral"
      } ${center ? "justify-center" : ""}`}
    >
      <span className="h-px w-8 bg-current" aria-hidden="true" />
      {children}
      {center && <span className="h-px w-8 bg-current" aria-hidden="true" />}
    </p>
  );
}

/** Classic divider: hairline — sparkle · twirling brush · sparkle — hairline. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-coral ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-current" />
      <Sparkle className="h-2.5 w-2.5 animate-twinkle text-peach" />
      <Brush className="h-12 w-12 animate-brush-twirl" />
      <Sparkle className="h-2.5 w-2.5 animate-twinkle text-peach [animation-delay:-1.3s]" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-current" />
    </div>
  );
}

/** Section heading: light weight, one word may be accented in italic coral. */
export function Heading({
  children,
  as: Tag = "h2",
  light = false,
  className = "",
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  light?: boolean;
  className?: string;
}) {
  return (
    <Tag
      className={`font-light leading-[1.1] tracking-[-0.025em] ${light ? "text-ivory" : "text-wine"} ${className}`}
    >
      {children}
    </Tag>
  );
}

export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-extralight italic text-coral">{children}</em>;
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "ivory";
  className?: string;
  onClick?: () => void;
};

export function Button({ href, children, variant = "solid", className = "", onClick }: ButtonProps) {
  const styles = {
    solid: "bg-wine text-ivory hover:bg-wine-deep",
    outline: "border border-wine/30 text-wine hover:border-wine hover:bg-wine hover:text-ivory",
    ivory: "bg-ivory text-wine hover:bg-white",
  }[variant];
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      onClick={onClick}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${styles} ${className}`}
    >
      {children}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      >
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    </Link>
  );
}

/** The studio's mark, tinted with the current text colour. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block bg-current [mask:url(/logo-mark-white.png)_center/contain_no-repeat] ${className}`}
    />
  );
}
