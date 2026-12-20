import { useCallback, useEffect, useRef, useState } from "react";
import { Contact } from "./components/Contact";
import { CookieConsent } from "./components/CookieConsent";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Indicators } from "./components/Indicators";
import { About, Chat, Faq, Footer, Marquee, Principles, Quote, Work } from "./components/Sections";
import { Splash } from "./components/Splash";
import { useParallax } from "./components/useParallax";
import { WorkAutobanking, WorkItau, WorkVicore } from "./components/WorkCase";
import { HEADER_H, scrollToId } from "./lib/scroll";
import { takePending, useRoute } from "./lib/route";

const TITLE_HOME = "Luiz Barros - Lead Product Designer & AI Engineer";
const TITLE_ITAU = "BikeItaú & Ifood App - Luiz Barros";
const TITLE_VICORE = "Vicore Telemedicine - Luiz Barros";
const TITLE_AUTOBANKING = "AutoBanking CaaS - Luiz Barros";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const route = useRoute();
  useParallax(route);
  // Route change: reset to the top, then apply a pending anchor (e.g. HOME → ABOUT from a case study) and update the title.
  const first = useRef(true);
  useEffect(() => {
    document.title = route === "/work-itau" ? TITLE_ITAU : route === "/work-vicore" ? TITLE_VICORE : route === "/work-autobanking" ? TITLE_AUTOBANKING : TITLE_HOME;
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    const id = takePending();
    if (id && id !== "home") requestAnimationFrame(() => scrollToId(id, HEADER_H));
  }, [route]);
  const openContact = useCallback(() => { opener.current = document.activeElement as HTMLElement | null; setContactOpen(true); }, []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const onFadeStart = useCallback(() => setEntered(true), []);
  return (
    <>
      <Splash onFadeStart={onFadeStart} />
      <Header entered={entered} onContact={openContact} />
      {route === "/work-itau" ? <WorkItau onContact={openContact} /> : route === "/work-vicore" ? <WorkVicore onContact={openContact} /> : route === "/work-autobanking" ? <WorkAutobanking onContact={openContact} /> : (
        <main>
          <Hero entered={entered} onContact={openContact} />
          <Indicators />
          <Quote />
          <About />
          <Principles />
          <Marquee />
          <Work />
          <Chat />
          <Faq />
        </main>
      )}
      <Footer />
      {contactOpen && <Contact onClose={closeContact} openerRef={opener} />}
      <CookieConsent ready={entered} />
    </>
  );
}
