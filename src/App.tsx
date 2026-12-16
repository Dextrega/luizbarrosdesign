import { useCallback, useRef, useState } from "react";
import { Contact } from "./components/Contact";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Indicators } from "./components/Indicators";
import { About, Chat, Faq, Footer, Marquee, Principles, Quote, Work } from "./components/Sections";
import { Splash } from "./components/Splash";
import { useParallax } from "./components/useParallax";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  useParallax();
  const openContact = useCallback(() => { opener.current = document.activeElement as HTMLElement | null; setContactOpen(true); }, []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const onFadeStart = useCallback(() => setEntered(true), []);
  return (
    <>
      <Splash onFadeStart={onFadeStart} />
      <Header entered={entered} onContact={openContact} />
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
      <Footer />
      {contactOpen && <Contact onClose={closeContact} openerRef={opener} />}
    </>
  );
}
