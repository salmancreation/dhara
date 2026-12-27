/** বুকমার্ক শুধু ডিভাইসে থাকে (R8) */
export type Saved = { href: string; title: string; text: string[] };
const KEY = "dhara.saved";
const EVENT = "dhara:saved";

export const read = () => { try { return localStorage.getItem(KEY) ?? "[]"; } catch { return "[]"; } };
export const parse = (raw: string): Saved[] => { try { return JSON.parse(raw); } catch { return []; } };
export function toggle(item: Saved) {
  const list = parse(read());
  const next = list.some((s) => s.href === item.href) ? list.filter((s) => s.href !== item.href) : [item, ...list];
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* জায়গা নেই বা বন্ধ */ }
  window.dispatchEvent(new Event(EVENT));
}
export function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener("storage", cb); };
}
