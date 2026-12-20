/**
 * PostHog (EU cloud). The project token is public by design (it only allows sending events).
 * Privacy-first: no cookies/localStorage (persistence "memory"), IPs anonymized by the project, Do Not Track respected,
 * session replay and surveys off. Skipped in the artifact preview, on localhost and in prerender.
 */
const TOKEN = "phc_wUcx4HAK5rt2eqw9nXCjUtrh7RoST6nwjUtkX3ays4yj";
const HOST = "https://eu.i.posthog.com";

export function initAnalytics() {
  if (import.meta.env.VITE_ROUTE_MODE === "hash" || import.meta.env.VITE_CONTACT_MODE === "demo") return;
  if (typeof window === "undefined" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  const start = () =>
    import("posthog-js").then(({ default: posthog }) => {
      posthog.init(TOKEN, {
        api_host: HOST,
        defaults: "2025-05-24", // enables history_change pageviews for the SPA routes
        persistence: "memory",
        respect_dnt: true,
        disable_session_recording: true,
        disable_surveys: true,
        person_profiles: "identified_only",
        advanced_disable_flags: true, // no feature flags used: skip the /flags request
      });
    });
  if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 4000 });
  else setTimeout(start, 2000);
}
