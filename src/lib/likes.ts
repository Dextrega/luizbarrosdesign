/** Likes are stored per browser (localStorage). `base` is the public count shown before this visitor's own like. */
const key = (slug: string) => `omn1:like:${slug}`;

export function readLiked(slug: string): boolean {
  try { return localStorage.getItem(key(slug)) === "1"; } catch { return false; }
}
export function writeLiked(slug: string, liked: boolean) {
  try { if (liked) localStorage.setItem(key(slug), "1"); else localStorage.removeItem(key(slug)); } catch { /* storage unavailable */ }
}
