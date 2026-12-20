/**
 * PostHog (EU cloud), opt-in. Nothing loads, no request is made and nothing is stored until the visitor clicks ACCEPT on the consent banner.
 * The project token is public by design (it only allows sending events). IPs are anonymized by the project, Do Not Track is respected,
 * session replay and surveys are off. Skipped in the artifact preview, on localhost and in prerender.
 * The choice itself ("granted" | "denied") is kept in localStorage so the banner doesn't come back on every visit.
 */
const TOKEN = "phc_wUcx4HAK5rt2eqw9nXCjUtrh7RoST6nwjUtkX3ays4yj";
const HOST = "https://eu.i.posthog.com";
const KEY = "omn1-consent";

export type Consent = "granted" | "denied";

export function readConsent(): Consent | null {
  try { const v = localStorage.getItem(KEY); return v === "granted" || v === "denied" ? v : null; } catch { return null; }
}
export function saveConsent(v: Consent) {
  try { localStorage.setItem(KEY, v); } catch { /* storage blocked: the choice just won't persist */ }
}

let started = false;
/** Starts PostHog (lazy chunk). Only call after consent was granted. */
export function startAnalytics() {
  // Build-time constants stay inline so the artifact build drops the posthog-js import entirely.
  if (import.meta.env.VITE_ROUTE_MODE === "hash" || import.meta.env.VITE_CONTACT_MODE === "demo") return;
  if (started || typeof window === "undefined" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  started = true;
  const start = () =>
    import("posthog-js").then(({ default: posthog }) => {
      posthog.init(TOKEN, {
        api_host: HOST,
        defaults: "2025-05-24", // enables history_change pageviews for the SPA routes
        persistence: "localStorage+cookie", // allowed because the visitor accepted
        respect_dnt: true,
        disable_session_recording: true,
        disable_surveys: true,
        person_profiles: "identified_only",
        advanced_disable_flags: true, // no feature flags used: skip the /flags request
      });
    });
  if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 4000 });
  else setTimeout(start, 500);
}

/** Called once on load: restores a previous "granted" choice. */
export function initAnalytics() {
  if (readConsent() === "granted") startAnalytics();
}
