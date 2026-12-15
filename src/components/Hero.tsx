import { TYPEWRITER_WORDS } from "../content";
import { ButtonCTA } from "./ButtonCTA";
import { go } from "./Header";
import { Typewriter } from "./Typewriter";

/** Layer order (bottom → top): background-color > pattern > video > fade > content. */
export function Hero({ entered }: { entered: boolean }) {
  return (
    <section id="home" className="hero dark" data-entered={entered}>
      <div className="hero__layer hero__pattern" />
      <video className="hero__layer hero__video" data-parallax="0.12" data-parallax-max="60" src="media/hero_video_alpha.webm" autoPlay loop muted playsInline preload="auto" aria-hidden="true" />
      <img className="hero__layer hero__fade" src="media/hero_fade_alpha.png" alt="" />
      <div className="hero__content" data-parallax="-0.05" data-parallax-max="30">
        <h1 className="hero__title">
          Design, measure and ship
          <br />
          something <Typewriter words={TYPEWRITER_WORDS} active={entered} />
        </h1>
        <p className="hero__sub">
          I'm Luiz Barros. For 12+ years I've turned complex journeys in fintech, mobility and proptech into simple, measurable products, from discovery to front-end.
        </p>
        <div className="hero__actions">
          <ButtonCTA className="w-x20" appearance="outlined" href="#work" onClick={go("work")}>MY WORK</ButtonCTA>
          <ButtonCTA className="w-x20" appearance="solid" href="#faq" onClick={go("faq")}>LET'S TALK</ButtonCTA>
        </div>
      </div>
    </section>
  );
}
