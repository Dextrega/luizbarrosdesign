import { useEffect, useState } from "react";
import { HEADER_H, scrollToId } from "../lib/scroll";
import { navigate } from "../lib/route";
import { NAV } from "../content";
import { ButtonCTA } from "./ButtonCTA";

/** Anchor click: scroll when the target is on this page, otherwise go to the home route first (e.g. from a case study) and scroll there. */
export const go = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  if (!document.getElementById(id)) return navigate("/", id);
  scrollToId(id, id === "home" ? 0 : HEADER_H);
};

type Theme = "dark" | "light";

/**
 * Header (Figma 15:5254). Content adapts to whatever surface sits beneath it: dark surface → light content
 * (theme "dark" tokens), light surface → dark content (theme "light" tokens). Menu items enter with the
 * ease-out-slow-600ms spring (mass 1 · stiffness 80 · damping 20), staggered.
 */
export function Header({ entered, onContact }: { entered: boolean; onContact: () => void }) {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    let raf = 0;
    const detect = () => {
      raf = 0;
      const stack = document.elementsFromPoint(window.innerWidth / 2, HEADER_H / 2);
      for (const el of stack) {
        if (el.closest(".header")) continue;
        const host = el.closest(".dark, .light");
        if (host) { setTheme(host.classList.contains("light") ? "light" : "dark"); return; }
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(detect); };
    detect();
    // capture: also catches scrolling of any inner container; the interval covers hosts that scroll the page from outside
    window.addEventListener("scroll", on, { passive: true, capture: true });
    window.addEventListener("resize", on);
    const iv = window.setInterval(on, 120);
    return () => { window.removeEventListener("scroll", on, true); window.removeEventListener("resize", on); clearInterval(iv); cancelAnimationFrame(raf); };
  }, []);

  return (
    <header className="header" data-theme={theme} data-entered={entered}>
      <div className="header__blur" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div>
      <div className="identity">
        <a href="#home" className="identity__logo" onClick={go("home")} aria-label="Luiz Barros — back to top">
          <img src="img/logo-dithering-inverse.svg" alt="" width={40} height={40} />
        </a>
        <div className="identity__text mono">
          <div className="identity__row">
            <span className="identity__name">LUIZ BARROS</span>
            <span className="identity__meta identity__meta--dim">V3 / DEC, 2026</span>
          </div>
          <span className="identity__meta">LEAD PRODUCT DESIGNER &amp; AI ENGINEER</span>
        </div>
      </div>
      <div className="header__menu">
        <nav className="header__nav" aria-label="Primary">
          {NAV.map((n, i) => (
            <span className="menu-item" style={{ ["--i" as string]: i }} key={n.target}>
              <ButtonCTA size="sm" appearance="ghost" href={`#${n.target}`} onClick={go(n.target)}>{n.label}</ButtonCTA>
            </span>
          ))}
        </nav>
        <span className="menu-item" style={{ ["--i" as string]: NAV.length }}>
          <ButtonCTA size="sm" appearance="solid" onClick={onContact}>BOOK A CALL</ButtonCTA>
        </span>
      </div>
    </header>
  );
}
