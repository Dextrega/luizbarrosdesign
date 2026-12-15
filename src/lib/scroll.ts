import { SCROLL_MS } from "../content";

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // easeInOutCubic

/** Animated anchor scroll (CSS scroll-behavior has no duration). 600ms by default. */
export function scrollToId(id: string, offset = 0, duration = SCROLL_MS) {
  const el = document.getElementById(id);
  if (!el) return;
  const target = id === "home" ? 0 : Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
  const start = window.scrollY;
  const dist = target - start;
  if (Math.abs(dist) < 2) return window.scrollTo(0, target);
  const t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / duration);
    window.scrollTo(0, start + dist * ease(p));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  history.replaceState(null, "", `#${id}`);
}

export const HEADER_H = 88;
