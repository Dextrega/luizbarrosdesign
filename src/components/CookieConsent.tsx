import { useEffect, useRef, useState } from "react";
import { readConsent, saveConsent, startAnalytics, type Consent } from "../lib/analytics";
import { ButtonCTA } from "./ButtonCTA";
import { XMark } from "./Icons";

/**
 * Figma 359:1579 "CookieModal" (Portfólio v3). ACCEPT → grants PostHog analytics; DECLINE and the X dismiss → denied.
 * The choice is remembered (localStorage) so the banner doesn't return. Fixed, centered, 48px from the bottom.
 * Always Dark theme (data-theme="dark"), 300ms move-in from the bottom on appear and a 300ms move-out on dismiss.
 */
const MOVE_MS = 300;
export function CookieConsent({ ready }: { ready: boolean }) {
  const [choice, setChoice] = useState<Consent | null>(() => readConsent());
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  if (!ready || choice) return null;
  const decide = (v: Consent) => {
    if (leaving) return;
    saveConsent(v);
    if (v === "granted") startAnalytics();
    setLeaving(true);
    timer.current = window.setTimeout(() => setChoice(v), MOVE_MS);
  };
  return (
    <div className={`consent${leaving ? " consent--out" : ""}`} data-theme="dark" role="dialog" aria-label="Cookie preferences" aria-describedby="consent-text">
      <div className="consent__text">
        <div className="consent__head">
          <p className="consent__title">We use cookies for analytics preferences</p>
          <button type="button" className="cta cta--sm cta--neutral cta--outlined consent__x" data-ds="ButtonIcon" aria-label="Dismiss and decline cookies" onClick={() => decide("denied")}>
            <XMark width={16} height={16} aria-hidden="true" />
          </button>
        </div>
        <p id="consent-text" className="consent__body">Cookies are used to improve your experience, analyze site traffic and understand how our content is used. By clicking "Accept all", you agree to the use of cookies. You can also decline non-essential cookies or learn more in our Privacy Policy.</p>
      </div>
      <div className="consent__actions">
        <ButtonCTA size="sm" appearance="outlined" className="w-x20" onClick={() => decide("denied")}>DECLINE</ButtonCTA>
        <ButtonCTA size="sm" appearance="solid" className="w-x20" onClick={() => decide("granted")}>ACCEPT</ButtonCTA>
      </div>
    </div>
  );
}
