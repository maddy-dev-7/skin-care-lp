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

export default function Home() {
  return (
    <>
      <main className="flex-1">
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
    </>
  );
}
