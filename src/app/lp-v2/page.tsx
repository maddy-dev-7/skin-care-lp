import Countdown from "@/components/classic/Countdown";
import Curriculum from "@/components/classic/Curriculum";
import Faq from "@/components/classic/Faq";
import Footer from "@/components/classic/Footer";
import Founder from "@/components/classic/Founder";
import Gallery from "@/components/classic/Gallery";
import Header from "@/components/classic/Header";
import Hero from "@/components/classic/Hero";
import Kit from "@/components/classic/Kit";
import MakeupStrip from "@/components/classic/MakeupStrip";
import Reveal from "@/components/classic/Reveal";
import Philosophy from "@/components/classic/Philosophy";
import Reels from "@/components/classic/Reels";
import Register from "@/components/classic/Register";
import Stories from "@/components/classic/Stories";

export default function LpV2Page() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <MakeupStrip />
        <Countdown />
        <Philosophy />
        <Curriculum />
        <Kit />
        <Gallery />
        <Stories />
        <Founder />
        <Reels />
        <Faq />
        <Register />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
