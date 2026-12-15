import { useCallback, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Indicators } from "./components/Indicators";
import { About, Chat, Faq, Footer, Marquee, Principles, Quote, Work } from "./components/Sections";
import { Splash } from "./components/Splash";
import { useParallax } from "./components/useParallax";

export default function App() {
  const [entered, setEntered] = useState(false);
  useParallax();
  const onFadeStart = useCallback(() => setEntered(true), []);
  return (
    <>
      <Splash onFadeStart={onFadeStart} />
      <Header entered={entered} />
      <main>
        <Hero entered={entered} />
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
    </>
  );
}
