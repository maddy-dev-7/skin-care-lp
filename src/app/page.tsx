import About from "@/components/About";
import AboutStudio from "@/components/AboutStudio";
import Contact from "@/components/Contact";
import Countdown from "@/components/Countdown";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Learn from "@/components/Learn";
import Marquee from "@/components/Marquee";
import Products from "@/components/Products";
import Reels from "@/components/Reels";
import Testimonials from "@/components/Testimonials";
import { Instrument_Sans } from "next/font/google";

// Main page font (headings + body). /lp-v2 keeps its own font.
const instrumentSans = Instrument_Sans({ subsets: ["latin"], display: "swap", variable: "--font-instrument-sans" });

export default function Home() {
  return (
    <div
      className={`${instrumentSans.className} ${instrumentSans.variable} flex flex-1 flex-col [--font-family--beautique:var(--font-instrument-sans)] [--font-family--lora:var(--font-instrument-sans)]`}
    >
      <main className="flex-1 text-maroon">
        <Hero />
        <Countdown />
        <AboutStudio />
        <Learn />
        <Products />
        <Gallery />
        <Marquee />
        <Testimonials />
        <About />
        <Reels />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
