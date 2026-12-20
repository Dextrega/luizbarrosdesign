import { useEffect, useRef, useState } from "react";
import { FAQ, FOOTER_NAV, LINKS, MARQUEE_ROWS, PRINCIPLES, WORK } from "../content";
import { ButtonCTA } from "./ButtonCTA";
import { go } from "./Header";
import { hrefFor, linkTo, type Route } from "../lib/route";
import { CheckCheck, Minus, Plus } from "./Icons";

export const Label = ({ name, light }: { name: string; light?: boolean }) => (
  <p className={`label mono ${light ? "label--light" : ""}`}><span className="label__dim">&lt; </span>{name}<span className="label__dim"> /&gt;</span></p>
);

/** Block03 — background video (media/block03-video.webm, 1280×720, 10s loop, poster = first frame) with parallax; the quote container is 800×400, bottom-right. */
export function Quote() {
  return (
    <section className="block03 light" aria-label="Quote">
      <div className="block03__bg" data-parallax="0.15" data-parallax-max="80"><video src="media/block03-video.webm" poster="img/block03-poster.webp" width={1280} height={720} autoPlay loop muted playsInline preload="metadata" aria-hidden="true" /></div>
      <div className="block03__box">
        <p className="block03__quote">“Good ideas are born from a good conversation. Good solutions are crafted through strategy, boldness, and personality.”</p>
        <img className="block03__avatar" src="img/avatar.png" alt="Luiz Barros" width={48} height={48} />
      </div>
    </section>
  );
}

export function About() {
  const headRef = useRef<HTMLHeadingElement>(null);
  const [hl, setHl] = useState(false);
  useEffect(() => {
    const el = headRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setHl(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section id="about" className="block04 light">
      <div className="container block04__inner">
        <div className="block04__head">
          <Label name="about_me" />
          <h2 className={`title${hl ? " is-in" : ""}`} ref={headRef}>
            I'm a Brazilian product designer and AI design engineer who likes hard, operational problems:{" "}
            <em className="serif serif--hl">the flows where people lose time, money or patience.</em>
          </h2>
        </div>
        <div className="block04__cols">
          <div className="block04__col block04__photo"><img src="img/img1.jpg" alt="Luiz Barros working at a café" /></div>
          <div className="block04__col">
            <p>I lead work end to end, from discovery and product strategy to design systems and front-end handoff, side by side with product, engineering and business. I'm self-taught by habit and curious by default, and I use AI to shorten the distance between an idea and something people can actually use.</p>
          </div>
          <div className="block04__col block04__col--split">
            <p>
              I'm also the founder of OMN1 Design, a design-led product and engineering studio, and partner at{" "}
              <a href={LINKS.vicore} target="_blank" rel="noopener noreferrer">Vicore</a>, a telemedicine medtech platform.
            </p>
            <ButtonCTA size="sm" appearance="solid" trailingIcon href={LINKS.cv} target="_blank" rel="noopener noreferrer">
              Curriculum Vitae (Dec, 2026)
            </ButtonCTA>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Principles() {
  return (
    <section className="block05 light">
      <div className="container">
        <ol className="principles">
          {PRINCIPLES.map((p) => (
            <li className="principle" key={p.n}>
              <span className="principle__n mono">{p.n}</span>
              <p className="principle__title">{p.title.map((l) => <span key={l}>{l}<br />{" "}</span>)}</p>
              <p className="principle__text">{p.text.map((l) => <span key={l}>{l}<br />{" "}</span>)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Block06 — endless lettering. Rows alternate left / right (4 rows); each track holds two copies so the loop restarts seamlessly. */
export function Marquee() {
  const rows = [{ dir: "left", dur: 70, delay: 0 }, { dir: "right", dur: 80, delay: -24 }, { dir: "left", dur: 75, delay: -48 }, { dir: "right", dur: 85, delay: -36 }] as const;
  return (
    <section className="block06 light" aria-hidden="true">
      {rows.map((r, i) => (
        <div className="block06__row" key={i}>
          <div className={`block06__track block06__track--${r.dir}`} style={{ animationDuration: `${r.dur}s`, animationDelay: `${r.delay}s` }}>
            {[0, 1].map((k) => (
              <div className="block06__set" key={k}>{MARQUEE_ROWS[i].map((w) => <span key={w}>{w}</span>)}</div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

/** Block07 — every card has the hover/focus state shown on Card2 of the frame. Images are placeholders. */
export function Work({ excludeTo, bordered }: { excludeTo?: Route; bordered?: boolean } = {}) {
  const items = WORK.filter((c) => !excludeTo || c.to !== excludeTo);
  return (
    <section id="work" className={`block07 dark${bordered ? " block07--bordered" : ""}`}>
      <div className="container block07__inner">
        <Label name="my_work" light />
        <div className="gallery" style={{ ["--n" as string]: items.length }}>
          {items.map((c) => (
            <a className="card" key={c.n} aria-label={`${c.title.replace("\n", " ")} — ${c.meta}`}
              {...(c.to ? { href: hrefFor(c.to), onClick: linkTo(c.to) } : { href: "#work", onClick: (e: React.MouseEvent) => e.preventDefault() })}>
              <img className="card__img" src={c.img} alt={`${c.title.replace("\n", " ")} — project cover (${c.meta})`} loading="lazy" />
              <div className="card__label mono">
                <div className="card__meta"><span>{c.n}</span><span>{c.meta}</span></div>
                <p className="card__title">{c.title}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Block08 — balloons are position:absolute relative to the 480×800 image, as in the frame. They enter from 48px above, message1 first, then message2. */
export function Chat() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <section className="block08 dark" aria-label="Collaboration">
      <div className="container block08__inner">
        <div className="chat" ref={ref} data-seen={seen}>
          <div className="chat__frame">
            <img className="chat__img" src="img/img2.jpg" alt="Luiz Barros reading a message on his phone" data-parallax="0.09" data-parallax-max="26" />
          </div>
          <div className="msg msg--in">
            <p>Hey man! I pushed a fix to prod—kind of a "Marcos Design" special, hehe. You can take a look and tweak it later, right? 🫣</p>
            <div className="msg__meta mono"><span>— Dev Marcos</span><span>17:59</span></div>
          </div>
          <div className="msg msg--out">
            <p>Np, hehe! I’ll let the Tech Lead know about your push and document it in the task. 😘</p>
            <div className="msg__meta msg__meta--out mono"><span>18:01</span><CheckCheck className="msg__check" width={16} height={16} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0); // Item1 open by default
  return (
    <section id="faq" className="block09 dark">
      <div className="container block09__inner">
        <div className="block09__head">
          <Label name="faq" light />
          <h2 className="title">Frequently<br />Asked Questions</h2>
        </div>
        <div className="block09__body">
          <div className="faq">
            {FAQ.map((it, i) => {
              const isOpen = open === i;
              return (
                <div className="faq__item" data-open={isOpen} key={it.q}>
                  <h3>
                    <button className="faq__q" aria-expanded={isOpen} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                      <span>{it.q}</span>
                      {isOpen ? <Minus width={16} height={16} /> : <Plus width={16} height={16} />}
                    </button>
                  </h3>
                  <div className="faq__panel" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                    <p>{it.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="block09__side">
            <figure className="testimonial">
              <blockquote>“Working with Luiz was extremely rewarding. I learned a great deal while sharing plenty of laughs. A fantastic experience with a multi-talented guy. I hope we see each other again soon!”</blockquote>
              <figcaption className="mono caption">— Thiago, Sr Product Designer @tembici</figcaption>
            </figure>
            <div className="contacts">
              <ButtonCTA appearance="solid" href={LINKS.bookCall} target="_blank" rel="noopener noreferrer">BOOK A 30 MIN CALL</ButtonCTA>
              <ButtonCTA appearance="ghost" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">&lt; linkedin.com/in/luizbarrosdesign /&gt;</ButtonCTA>
              <ButtonCTA appearance="ghost" href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">&lt; wa.me/+5511945835876 /&gt;</ButtonCTA>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="footer light">
      <div className="container footer__inner">
        <div className="footer__left">
          <a href="#home" onClick={go("home")} aria-label="Back to top"><img src="img/logo.svg" alt="" width={40} height={40} /></a>
          <div className="footer__info mono">
            <p>.LUIZ BARROS</p>
            <p>/ Lead Product Designer &amp; AI Engineer<br />/ São Paulo, Brazil (UTC−3)<br />/ © 2026 Luiz Barros</p>
          </div>
        </div>
        <div className="footer__right">
          <nav className="footer__nav" aria-label="Footer" data-theme="dark">
            {FOOTER_NAV.map((n) => <ButtonCTA key={n.target} size="sm" variant="inverse" appearance="ghost" href={`#${n.target}`} onClick={go(n.target)}>{n.label}</ButtonCTA>)}
          </nav>
          <div className="footer__social">
            {([["LinkedIn", LINKS.linkedin, "linkedin"], ["Email", LINKS.email, "mail"], ["WhatsApp", LINKS.whatsapp, "whatsapp"], ["Instagram", LINKS.instagram, "instagram"]] as const).map(([n, href, f]) => (
              n === "Email" ? <EmailLink key={n} href={href} icon={f} /> :
              <a className="iconbtn" key={n} href={href} aria-label={n} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"><img src={`icons/${f}.svg`} alt="" width={20} height={20} /></a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Footer e-mail: keeps the mailto: link (opens the default mail app) and also copies the address, so it still works when no mail client is set up. */
function EmailLink({ href, icon }: { href: string; icon: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const address = href.startsWith("mailto:") ? href.slice(7) : "";
  const onClick = () => {
    if (!address) return;
    try { void navigator.clipboard?.writeText(address).then(() => { setCopied(true); window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setCopied(false), 2200); }, () => {}); } catch { /* clipboard unavailable */ }
  };
  return (
    <span className="footer__mail">
      <a className="iconbtn" href={href} aria-label="Email" onClick={onClick}><img src={`icons/${icon}.svg`} alt="" width={20} height={20} /></a>
      {copied && <span className="footer__copied" role="status">Email copied</span>}
    </span>
  );
}
