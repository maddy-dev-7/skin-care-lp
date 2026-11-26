import About from "@/components/About";
import Countdown from "@/components/Countdown";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Reels from "@/components/Reels";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      {/* <Countdown /> */}
      <About />
      <Marquee />
      <Reels />
      <Testimonials />
      <Faq />
    </main>
  );
}
