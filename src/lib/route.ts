import { useSyncExternalStore } from "react";
import { playGlitch } from "./effectGlitchPixeled";

/**
 * Minimal router. Real site: path routes ("/" and "/work-itau", History API + a SPA rewrite in vercel.json).
 * Artifact preview (VITE_ROUTE_MODE="hash"): a single-file page cannot serve paths, so the same routes live in the hash ("#/work-itau").
 */
export type Route = "/" | "/work-itau" | "/work-vicore" | "/work-autobanking";
export const ROUTES: Route[] = ["/", "/work-itau", "/work-vicore", "/work-autobanking"];
const HASH_MODE = import.meta.env.VITE_ROUTE_MODE === "hash";

const read = (): Route => {
  const p = HASH_MODE ? location.hash.replace(/^#/, "") : location.pathname;
  const clean = ("/" + p.replace(/^\/+/, "")).replace(/\/+$/, "") || "/";
  return (ROUTES as string[]).includes(clean) ? (clean as Route) : "/";
};

let current: Route = typeof window === "undefined" ? "/" : read();
const subs = new Set<() => void>();
const emit = () => { const n = read(); if (n !== current) { current = n; subs.forEach((f) => f()); } };

if (typeof window !== "undefined") {
  // Browser back/forward: the route has already changed, so only the reveal half of the glitch plays.
  const onPop = () => { const changed = read() !== current; if (changed) playGlitch(emit, "reveal"); else emit(); };
  window.addEventListener("popstate", onPop);
  window.addEventListener("hashchange", onPop);
}

/** Anchor href for a route (so middle-click / copy link work). */
export const hrefFor = (r: Route) => (HASH_MODE ? (r === "/" ? "#" : `#${r}`) : r);

/** A scroll target to apply after the next route change ("home" → top). */
let pending: string | null = null;
export const takePending = () => { const p = pending; pending = null; return p; };

/** Route change with the effect-glitch-pixeled transition (100 ms). */
export function navigate(to: Route, scrollTo?: string) {
  if (to === current) return go(to, scrollTo);
  playGlitch(() => go(to, scrollTo));
}

function go(to: Route, scrollTo?: string) {
  pending = scrollTo ?? null;
  if (to === current) { subs.forEach((f) => f()); return; } // same route: let the app apply the pending scroll
  try { history.pushState(null, "", hrefFor(to) === "#" ? location.pathname + location.search : hrefFor(to)); } catch { /* sandboxed */ }
  emit();
  if (read() !== to) { current = to; subs.forEach((f) => f()); }
}

export const useRoute = (): Route =>
  useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => current, () => current);

/** onClick for <a href={hrefFor(route)}>: plain left clicks navigate in-app; modified clicks keep the browser's behaviour. */
export const linkTo = (to: Route, scrollTo?: string) => (e: React.MouseEvent) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); navigate(to, scrollTo);
};

/** Build-time only (scripts/postbuild.mjs): render a given route to static HTML. */
export function __prerenderRoute(r: Route) { current = r; }
