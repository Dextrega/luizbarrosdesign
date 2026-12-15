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

  return (
    <section className="block02 dark">
      <div className="container block02__inner">
        <div className="indicators" ref={ref} data-parallax="0.03" data-parallax-max="16">
          {INDICATORS.map((it) => (
            <div className="indicator" key={it.caption[0]}>
              <p className="indicator__num mono" aria-label={`${it.value}${it.suffix}`}>
                <span aria-hidden="true"><CountUp to={it.value} run={run} />{it.suffix}</span>
              </p>
              <p className="indicator__cap">{it.caption.map((l) => <span key={l}>{l}</span>)}</p>
            </div>
          ))}
        </div>
        <ul className="partners" aria-label="Companies and clients" data-parallax="0.06" data-parallax-max="28">
          {PARTNERS.map((p) => (
            <li className="partner" key={p.name}><span className="partner__logo" style={{ ["--logo" as string]: `url(${p.src})` }}><img src={p.src} alt={p.name} /></span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
