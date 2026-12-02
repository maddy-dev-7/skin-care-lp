import type { Metadata } from "next";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Makeup Workshop | DSmakeoverartistry",
  description:
    "A hands-on, two-day makeup workshop by DSmakeoverartistry. Learn professional bridal and occasion makeup techniques.",
};

export default function LpV2Layout({ children }: LayoutProps<"/lp-v2">) {
  return <div className={`${poppins.className} flex min-h-full flex-1 flex-col bg-ivory text-ink`}>{children}</div>;
}
