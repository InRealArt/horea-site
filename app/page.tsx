import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Heritage from "@/components/Heritage";
import Works from "@/components/Works";
import Artist from "@/components/Artist";
import Opera from "@/components/Opera";
import Cv from "@/components/Cv";
import PressSection from "@/components/PressSection";
import Sculpture from "@/components/Sculpture";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Lightbox from "@/components/Lightbox";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Heritage />
        <Works />
        <div className="frise" />
        <Artist />
        <Opera />
        <Cv />
        <PressSection />
        <div className="frise" />
        <Sculpture />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Lightbox />
    </>
  );
}
