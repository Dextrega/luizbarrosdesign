/**
 * effect-glitch-pixeled — page transition (200 ms, monochrome, dark grey → black only) inspired by the glitch in the hero video:
 * macro-block pixelation + horizontal slice streaks with a dark channel split (no light pixels, no colour).
 * Cover (first half): random blocks fill the viewport. At the midpoint the route is swapped. Reveal (second half): blocks clear.
 * Pure canvas + rAF, no dependencies. The overlay never blocks input (pointer-events: none).
 */
export const GLITCH_MS = 200;

const PALETTE: [string, number][] = [["#000000", 46], ["#0a0a0a", 20], ["#141414", 14], ["#1e1e1e", 12], ["#2a2a2a", 8]];
const pick = (r: number) => { let t = r * 100; for (const [c, w] of PALETTE) { if ((t -= w) < 0) return c; } return PALETTE[0][0]; };

let canvas: HTMLCanvasElement | null = null;
let running = false;

function ensureCanvas() {
  if (canvas) return canvas;
  canvas = document.createElement("canvas");
  canvas.className = "effect-glitch-pixeled";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  return canvas;
}

/** Draw one frame. `cover` 0..1 = share of blocks (and streak intensity) currently visible. */
function draw(ctx: CanvasRenderingContext2D, w: number, h: number, cover: number, seed: number, cells: { x: number; y: number; r: number; c: number }[], size: number) {
  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = "source-over";
  for (const b of cells) {
    if (b.r < cover) { ctx.fillStyle = pick(((b.c + seed * 0.37) % 1 + 1) % 1); ctx.fillRect(b.x, b.y, size, size); }
  }
  // slice streaks: shifted full-height bands with RGB split
  const bars = Math.round(3 + cover * 7);
  ctx.globalCompositeOperation = "source-over"; // never "screen": nothing may brighten
  for (let i = 0; i < bars; i++) {
    const rnd = (k: number) => { const x = Math.sin((i + 1) * 12.9898 + seed * 78.233 + k * 4.1414) * 43758.5453; return x - Math.floor(x); };
    const bh = 4 + Math.floor(rnd(1) * 28), y = Math.floor(rnd(2) * (h - bh)), dx = (rnd(3) - 0.5) * w * 0.35 * (0.4 + cover);
    ctx.fillStyle = "rgba(42,42,42,.7)"; ctx.fillRect(dx, y, w, bh);
    ctx.fillStyle = "rgba(0,0,0,.7)"; ctx.fillRect(-dx * 0.6, y + 2, w, Math.max(2, bh - 2));
  }
  ctx.globalCompositeOperation = "source-over";
}

/** Plays the effect. `swap` is called once, at the midpoint (screen fully covered). `phase`: "full" | "reveal" (only the second half, e.g. after browser back). */
export function playGlitch(swap: () => void, phase: "full" | "reveal" = "full") {
  if (typeof window === "undefined" || running) { swap(); return; }
  running = true;
  const cv = ensureCanvas();
  const w = (cv.width = window.innerWidth), h = (cv.height = window.innerHeight);
  const size = w < 760 ? 24 : 40;
  const cells: { x: number; y: number; r: number; c: number }[] = [];
  for (let y = 0; y < h; y += size) for (let x = 0; x < w; x += size) cells.push({ x, y, r: Math.random(), c: Math.random() });
  const ctx = cv.getContext("2d")!;
  const root = document.documentElement;
  const half = GLITCH_MS / 2;
  let swapped = phase === "reveal";
  if (swapped) swap();
  root.classList.add("fx-glitch");
  const t0 = performance.now();
  let frame = 0;
  const tick = (now: number) => {
    const t = Math.min(GLITCH_MS, now - t0);
    const inCover = phase === "full" && t < half;
    if (!swapped && t >= half) { swapped = true; swap(); }
    // cover rises to 1 at the midpoint (full phase) / starts covered (reveal phase), then falls to 0
    const cover = phase === "full" ? (t < half ? t / half : 1 - (t - half) / half) : 1 - t / GLITCH_MS;
    if (t >= GLITCH_MS) {
      ctx.clearRect(0, 0, w, h); root.classList.remove("fx-glitch"); cv.style.display = "none"; running = false; return;
    }
    cv.style.display = "block";
    draw(ctx, w, h, inCover ? Math.min(1, cover * 1.15) : Math.min(1, cover * 1.15), ++frame, cells, size);
    requestAnimationFrame(tick);
  };
  cv.style.display = "block";
  requestAnimationFrame(tick);
}
