import Image from "next/image";
import Link from "next/link";

// Torn-paper top edge (fixed path so server and browser render the same)
const TORN_EDGE =
  "M0 40 L0 18.0 L11.3 14.0 L19.1 14.6 L27.0 19.6 L32.1 15.2 L35.6 19.6 L45.9 11.7 L55.1 19.0 L66.3 15.2 L72.3 12.1 L77.9 23.1 L88.8 10.8 L96.4 15.9 L99.9 15.1 L111.2 17.2 L116.8 15.1 L124.5 18.6 L131.7 22.1 L139.3 17.1 L145.9 19.9 L152.0 14.6 L162.9 14.8 L167.3 11.1 L176.0 12.0 L180.2 22.9 L191.2 22.7 L194.3 13.5 L199.4 20.4 L204.5 22.3 L215.6 19.0 L224.3 15.7 L236.0 17.9 L241.0 19.1 L250.3 20.9 L261.6 11.8 L264.9 22.4 L276.5 20.7 L286.1 22.4 L292.7 22.4 L301.3 20.3 L308.1 12.8 L320.1 18.9 L324.9 19.0 L332.9 20.8 L337.6 16.3 L345.3 17.9 L351.5 18.1 L356.4 20.1 L365.3 9.8 L376.5 22.7 L379.8 20.7 L390.8 10.5 L394.8 6.3 L399.5 11.9 L404.7 16.4 L413.8 20.8 L417.3 13.2 L421.7 23.0 L426.6 20.6 L435.4 17.8 L439.1 15.8 L445.8 11.3 L455.8 20.7 L467.5 21.2 L473.6 15.7 L481.7 20.1 L491.3 22.4 L498.2 16.8 L504.4 11.1 L513.8 20.3 L518.7 13.3 L529.9 21.2 L537.8 16.2 L548.6 13.8 L555.2 12.6 L566.3 21.5 L577.2 11.6 L580.2 17.4 L591.2 12.4 L600.5 13.9 L608.9 20.5 L618.3 23.4 L628.3 19.8 L632.2 10.6 L640.4 13.5 L649.1 21.4 L652.6 19.7 L661.5 13.9 L671.9 15.9 L681.5 22.7 L690.9 12.2 L702.5 8.7 L713.4 23.4 L716.6 16.6 L722.5 17.1 L726.4 18.8 L735.9 17.2 L744.5 23.5 L753.9 18.4 L757.4 20.2 L765.3 15.4 L768.9 11.1 L773.7 19.0 L784.3 16.0 L790.9 30.7 L795.7 20.4 L805.5 20.6 L815.9 14.5 L821.1 22.3 L828.6 22.1 L838.5 23.6 L847.9 14.5 L858.5 19.2 L868.6 19.7 L871.9 18.1 L882.5 22.1 L890.6 16.4 L900.4 17.2 L905.6 19.8 L910.9 18.6 L919.0 14.4 L927.7 18.0 L931.8 14.7 L940.6 15.4 L944.7 8.4 L948.5 18.9 L952.4 21.8 L956.5 12.8 L965.0 18.1 L972.4 22.1 L981.0 20.3 L992.7 14.9 L998.5 22.0 L1006.4 13.3 L1011.1 21.4 L1022.6 8.4 L1031.2 25.3 L1043.0 21.8 L1048.0 18.8 L1051.2 22.1 L1056.9 20.4 L1065.5 12.8 L1072.4 10.7 L1083.0 11.2 L1089.8 17.4 L1096.7 18.9 L1103.6 18.7 L1110.7 21.7 L1117.4 23.2 L1121.4 13.4 L1126.8 12.0 L1135.4 14.0 L1145.4 29.8 L1152.6 13.9 L1162.0 20.2 L1171.8 11.2 L1181.7 19.5 L1193.1 24.0 L1197.5 22.4 L1206.8 15.9 L1213.8 17.7 L1218.4 12.6 L1230.3 17.6 L1237.9 10.2 L1244.8 7.9 L1249.0 14.4 L1260.0 19.4 L1265.5 20.4 L1269.3 10.8 L1274.2 15.1 L1279.5 20.0 L1290.2 12.5 L1296.9 18.3 L1307.8 21.9 L1319.5 20.4 L1331.2 22.9 L1340.0 22.5 L1347.0 20.8 L1355.5 10.1 L1363.5 10.5 L1366.6 23.3 L1377.4 28.8 L1383.7 18.9 L1390.0 17.6 L1396.7 24.8 L1404.9 18.9 L1411.5 10.6 L1416.2 23.6 L1420.6 15.9 L1427.5 14.3 L1430.6 13.1 L1433.9 22.3 L1440.0 19.5 L1440 40Z";

const menu = [
  { label: "About", href: "#about" },
  { label: "What You'll Learn", href: "#learn" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reels", href: "#reels" },
  { label: "FAQ", href: "#faq" },
  { label: "Register", href: "#register" },
];

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/dsmakeoverartistry",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Call 074017 88799",
    href: "tel:+917401788799",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
      </svg>
    ),
  },
  {
    label: "Find us on Google Maps",
    href: "https://maps.google.com/?q=DSmakeoverartistry,+Chennai",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    ),
  },
];

// Cache Components is on, so `new Date()` must be cached to be prerendered.
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="relative bg-[#2e2a29] text-white">
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-6 w-full text-[#2e2a29] sm:h-8"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={TORN_EDGE} fill="currentColor" />
      </svg>
      <div className="mx-auto w-full max-w-[1920px] px-6 pt-16 sm:px-10 md:pt-20 lg:px-16 xl:px-28">
        <div className="flex flex-col items-center gap-10 xl:flex-row xl:justify-between xl:gap-16">
          {/* Brand */}
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
            <Link href="/" aria-label="DSmakeoverartistry home" className="w-fit">
              <Image src="/logo-mark-white.png" alt="" width={195} height={160} className="h-16 w-auto" />
            </Link>
            <div className="flex gap-3">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-neutral-900"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Menu */}
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-y-3 text-lg">
              {menu.map(({ label, href }, i) => (
                <li key={label} className="flex items-center">
                  {i > 0 && <span className="mx-4 h-5 w-px bg-white/40 sm:mx-6" aria-hidden="true" />}
                  <Link href={href} className="whitespace-nowrap transition-opacity hover:opacity-70">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-white/30 py-6 text-center text-sm text-white/60">
          © <CopyrightYear /> DSmakeoverartistry. All rights reserved.
        </div>

        {/* Big faded wordmark, scaled to the container width and cropped at the bottom */}
        <svg
          viewBox="0 0 1000 96"
          className="block w-full select-none text-white/[0.07]"
          aria-hidden="true"
        >
          <text
            x="500"
            y="104"
            textAnchor="middle"
            textLength="990"
            lengthAdjust="spacingAndGlyphs"
            fontSize="115"
            fill="currentColor"
            className="font-beautique"
          >
            DSmakeoverartistry
          </text>
        </svg>
      </div>
    </footer>
  );
}
