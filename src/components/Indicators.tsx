import { useEffect, useRef, useState } from "react";
import { INDICATORS, PARTNERS } from "../content";

const DURATION = 1600;

function CountUp({ to, run }: { to: number; run: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0; const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / DURATION);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{v}</>;
}

/** Block02. Count-up runs once, the first time the block is seen. */
export function Indicators() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el); return () => io.disconnect();
  }, []);

  // Mouse-drag for the single-row partners carousel (≤400px). Touch uses native horizontal scroll.
  const partnersRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = partnersRef.current; if (!el) return;
    let down = false, startX = 0, startLeft = 0, moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || el.scrollWidth <= el.clientWidth) return;
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft; el.classList.add("is-dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX; if (Math.abs(dx) > 3) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => { if (!down) return; down = false; el.classList.remove("is-dragging"); if (moved) window.setTimeout(() => { moved = false; }, 0); };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => { el.removeEventListener("pointerdown", onDown); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp); };
  }, []);

  return (
    <section className="block02 dark">
      <div className="container block02__inner">
        <div className="indicators" ref={ref} data-parallax="0.07" data-parallax-max="36">
          {INDICATORS.map((it) => (
            <div className="indicator" key={it.caption[0]}>
              <p className="indicator__num mono">
                <span className="sr-only">{it.value}{it.suffix}</span>
                <span aria-hidden="true"><CountUp to={it.value} run={run} />{it.suffix}</span>
              </p>
              <p className="indicator__cap">{it.caption.map((l) => <span key={l}>{l}{" "}</span>)}</p>
            </div>
          ))}
        </div>
        <ul className="partners" ref={partnersRef} aria-label="Companies and clients" data-parallax="0.12" data-parallax-max="60">
          {PARTNERS.map((p) => (
            <li className="partner" key={p.name}><span className="partner__logo" style={{ WebkitMaskImage: `url(${p.src})`, maskImage: `url(${p.src})` }}><img src={p.src} alt={p.name} draggable={false} /></span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
