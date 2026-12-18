import { useEffect, useState } from "react";
import { SPLASH_FADE_MS, SPLASH_MS } from "../content";

const KEY = "lb-splash-seen";
const seen = () => { try { return typeof sessionStorage !== "undefined" && sessionStorage.getItem(KEY) === "1"; } catch { return false; } };
const mark = () => { try { sessionStorage.setItem(KEY, "1"); } catch { /* storage unavailable: the splash simply plays again */ } };

/** 1200ms total (last 300ms = ease-out dissolve), only on the first visit of a session. Repeat visits skip it and enter at once. */
export function Splash({ onFadeStart }: { onFadeStart: () => void }) {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">(() => (seen() ? "gone" : "show"));

  useEffect(() => {
    if (phase === "gone") { onFadeStart(); return; }
    document.documentElement.style.overflow = "hidden";
    const t1 = setTimeout(() => { setPhase("fade"); onFadeStart(); }, SPLASH_MS - SPLASH_FADE_MS);
    const t2 = setTimeout(() => { setPhase("gone"); mark(); document.documentElement.style.overflow = ""; }, SPLASH_MS);
    return () => { clearTimeout(t1); clearTimeout(t2); document.documentElement.style.overflow = ""; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
