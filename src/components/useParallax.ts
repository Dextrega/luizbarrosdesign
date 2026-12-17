import { useEffect } from "react";

/**
 * Subtle parallax. Elements with data-parallax="<speed>" (and optional data-parallax-max="<px>") get a --py offset
 * derived from where their section sits relative to the viewport centre.
 */
export function useParallax(routeKey?: string) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vc = window.innerHeight / 2;
      for (const el of els) {
        const host = (el.closest("[data-parallax-host], section, footer") as HTMLElement) ?? el;
        const r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
        const speed = parseFloat(el.dataset.parallax || "0.05");
        const max = parseFloat(el.dataset.parallaxMax || "40");
        const y = Math.max(-max, Math.min(max, (vc - (r.top + r.height / 2)) * speed));
        el.style.setProperty("--py", y.toFixed(1));
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true, capture: true });
    window.addEventListener("resize", on);
    const iv = window.setInterval(on, 120);
    return () => { window.removeEventListener("scroll", on, true); window.removeEventListener("resize", on); clearInterval(iv); cancelAnimationFrame(raf); };
  }, [routeKey]);
}
