import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import TrustBar from "@/components/TrustBar";
import BoxBuilder from "@/components/BoxBuilder";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import TealBand from "@/components/TealBand";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ScrollStory from "@/components/ScrollStory";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollStory />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Menu />
        <TrustBar />
        <BoxBuilder />
        <Process />
        <Reviews />
        <TealBand />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
