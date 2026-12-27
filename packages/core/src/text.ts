const BN = "০১২৩৪৫৬৭৮৯";
/** ক খ গ … দফার ধারা (যেমন ৫৪ক) = ইংরেজি 54A */
const SUFFIX = "কখগঘঙচছজঝঞ";

export const toBnDigits = (s: string | number) => String(s).replace(/\d/g, (d) => BN[Number(d)]);
export const toEnDigits = (s: string) => s.replace(/[০-৯]/g, (d) => String(BN.indexOf(d)));

/** ড়/ঢ়/য় দুভাবে টাইপ হয়; NFC করলে দুটোই এক রূপে আসে। */
export const normalize = (s: string) =>
  s.normalize("NFC").replace(/[‌‍]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

/** "৫৪ক" → "54a", "54 A" → "54a" */
export function normalizeNumber(raw: string): string {
  const s = toEnDigits(raw.normalize("NFC")).replace(/[\s.।\-]/g, "").toLowerCase();
  return s.replace(/^(\d+)([ক-ঞ]+)$/, (_, n, l: string) =>
    n + [...l].map((c) => "abcdefghij"[SUFFIX.indexOf(c)] ?? c).join(""),
  );
}
