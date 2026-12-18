import { useLayoutEffect, useEffect, useRef, useState, type CSSProperties } from "react";

const TYPE_MS = 90, DELETE_MS = 45, HOLD_MS = 1600, GAP_MS = 350;
type Phase = "typing" | "hold" | "deleting" | "gap";

/** Typewriter driven by CSS, laid over a hidden ghost of the longest word (no layout shift) (width + steps() + blinking caret). JS only sequences the phases and measures the word. */
export function Typewriter({ words, active }: { words: string[]; active: boolean }) {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const inner = useRef<HTMLSpanElement>(null);
  const [w, setW] = useState(0);
  const word = words[i];
  // The longest word is rendered once, invisible, so the h1 has its final size from the very first paint.
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  // Measure the word, and re-measure when webfonts finish loading or the size changes.
  useLayoutEffect(() => {
    const el = inner.current; if (!el) return;
    const measure = () => setW(el.getBoundingClientRect().width);
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [word]);

  useEffect(() => {
    if (!active) return;
    const n = word.length;
    const plan: Record<Phase, [number, Phase]> = {
      typing: [TYPE_MS * n, "hold"], hold: [HOLD_MS, "deleting"], deleting: [DELETE_MS * n, "gap"], gap: [GAP_MS, "typing"],
    };
    const [ms, to] = plan[phase];
    const t = setTimeout(() => {
      if (phase === "gap") setI((x) => (x + 1) % words.length);
      setPhase(to);
    }, ms);
    return () => clearTimeout(t);
  }, [phase, word, active, words.length]);

  const style = {
    "--w": `${w}px`,
    "--n": word.length,
    "--dur": `${(phase === "deleting" ? DELETE_MS : TYPE_MS) * word.length}ms`,
  } as CSSProperties;

  return (
    <span className="tw-box">
      <span className="tw-ghost serif" aria-hidden="true">{longest}</span>
      <span className="tw-live">
      <span className="tw serif" data-phase={active ? phase : "gap"} style={style} aria-label={word} role="text">
        <span ref={inner} className="tw__word" aria-hidden="true">{word}</span>
      </span>
      <span className="caret" aria-hidden="true">|</span>
      </span>
    </span>
  );
}
