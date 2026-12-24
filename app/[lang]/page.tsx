import { getDictionary, getLocale } from "./dictionaries";
import { RESTORE_SCRIPT } from "@/lib/lang-position";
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

export default async function Home() {
  const dict = await getDictionary();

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
        <PressSection t={dict.press} />
        <div className="frise" />
        <Sculpture />
        <Faq />
        <Contact t={dict.contact} lang={await getLocale()} />
      </main>
      <Footer />
      <script dangerouslySetInnerHTML={{ __html: RESTORE_SCRIPT }} />
      <Lightbox t={dict.works} />
    </>
  );
}
