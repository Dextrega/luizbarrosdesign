import { useEffect, useState } from "react";
import { SPLASH_FADE_MS, SPLASH_MS } from "../content";

/** 2000ms total; the last 300ms is the ease-out dissolve. Calls onFadeStart so the hero can enter underneath. */
export function Splash({ onFadeStart }: { onFadeStart: () => void }) {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const t1 = setTimeout(() => { setPhase("fade"); onFadeStart(); }, SPLASH_MS - SPLASH_FADE_MS);
    const t2 = setTimeout(() => { setPhase("gone"); document.documentElement.style.overflow = ""; }, SPLASH_MS);
    return () => { clearTimeout(t1); clearTimeout(t2); document.documentElement.style.overflow = ""; };
  }, [onFadeStart]);

  if (phase === "gone") return null;
  return (
    <div className="splash" data-phase={phase} style={{ transitionDuration: `${SPLASH_FADE_MS}ms` }} aria-hidden="true">
      <div className="splash__layer splash__pattern" />
      <img className="splash__layer splash__fade" src="media/hero_fade_alpha.png" alt="" />
      <video className="splash__loader" src="media/loader.webm" width={64} height={64} autoPlay loop muted playsInline />
    </div>
  );
}
