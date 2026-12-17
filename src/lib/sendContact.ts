/**
 * Contact delivery. Real sends need a form backend: build with VITE_CONTACT_ENDPOINT=<https URL>
 * (Formspree, Resend route, own API…). The request carries an `Idempotency-Key` header so a retry of the
 * same payload can never create a duplicate message.
 * VITE_CONTACT_MODE=demo (used by the preview artifact only) simulates delivery; put "[fail]" in the message to see the error state.
 */
export type ContactPayload = Record<string, string>;
const ENDPOINT = (import.meta.env?.VITE_CONTACT_ENDPOINT as string | undefined) ?? "";
const MODE = (import.meta.env?.VITE_CONTACT_MODE as string | undefined) ?? "";

export async function sendContact(payload: ContactPayload, idempotencyKey: string): Promise<void> {
  if (MODE === "demo") {
    await new Promise((r) => setTimeout(r, 1200));
    if (/\[fail\]/i.test(payload.message ?? "")) throw new Error("demo failure");
    return;
  }
  if (!ENDPOINT) throw new Error("Contact endpoint is not configured");
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", "Idempotency-Key": idempotencyKey },
    body: JSON.stringify({ ...payload, idempotencyKey }),
  });
  if (!res.ok) throw new Error(`Contact request failed (${res.status})`);
}
