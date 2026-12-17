// Vercel Function: POST /api/contact  → sends the message through Resend (https://resend.com).
// Environment variables (Vercel → Settings → Environment Variables):
//   RESEND_API_KEY  (required)  API key from resend.com
//   CONTACT_TO      (required)  inbox that receives the messages
//   CONTACT_FROM    (optional)  verified sender, e.g. "Portfolio <contact@yourdomain.com>"; defaults to Resend's onboarding sender
// The `Idempotency-Key` header is forwarded to Resend, so retrying the same submit never sends the message twice.
type Req = { method?: string; headers: Record<string, string | string[] | undefined>; body?: unknown };
type Res = { status: (c: number) => Res; json: (b: unknown) => void; setHeader: (k: string, v: string) => void };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "method_not_allowed" }); }
  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO;
  if (!key || !to) return res.status(503).json({ error: "not_configured" });

  let b: Record<string, unknown> = {};
  try { b = typeof req.body === "string" ? JSON.parse(req.body) : (req.body as Record<string, unknown>) ?? {}; } catch { return res.status(400).json({ error: "bad_json" }); }
  const d = { first: str(b.first, 80), last: str(b.last, 80), email: str(b.email, 160), phone: str(b.phone, 40), topic: str(b.topic, 120), source: str(b.source, 120), message: str(b.message, 300) };
  if (Object.values(d).some((v) => !v) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return res.status(400).json({ error: "invalid" });

  const idem = String(req.headers["idempotency-key"] ?? b.idempotencyKey ?? "").slice(0, 120);
  const html = `<p><b>${esc(d.first)} ${esc(d.last)}</b> &lt;${esc(d.email)}&gt;<br>${esc(d.phone)}</p><p><b>About:</b> ${esc(d.topic)}<br><b>Found me via:</b> ${esc(d.source)}</p><p style="white-space:pre-wrap">${esc(d.message)}</p>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...(idem ? { "Idempotency-Key": idem } : {}) },
    body: JSON.stringify({ from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>", to: [to], reply_to: d.email, subject: `[Portfolio] ${d.topic} — ${d.first} ${d.last}`, html }),
  });
  if (!r.ok) return res.status(502).json({ error: "send_failed" });
  return res.status(200).json({ ok: true });
}
