/** Google Translate-এর পাতায় একবারে ৫০০০ অক্ষর যায়; URL ছোট রাখতে একটু কমে ভাঙা হয়। */
const LIMIT = 4500;

export function translateLinks(paragraphs: string[], limit = LIMIT): string[] {
  // সংশোধনের টীকার ছোট সংখ্যা অনুবাদে গোলমাল করে, তাই বাদ
  const clean = paragraphs.map((p) => p.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, "").trim()).filter(Boolean);
  const chunks: string[] = [];
  let current = "";
  for (let p of clean) {
    while (p.length > limit) {
      const cut = p.lastIndexOf(" ", limit);
      const at = cut > 0 ? cut : limit;
      if (current) chunks.push(current);
      current = "";
      chunks.push(p.slice(0, at));
      p = p.slice(at).trim();
    }
    if (current && current.length + p.length + 1 > limit) {
      chunks.push(current);
      current = p;
    } else current = current ? `${current}\n${p}` : p;
  }
  if (current) chunks.push(current);
  return chunks.map((text) => `https://translate.google.com/?sl=auto&tl=bn&op=translate&text=${encodeURIComponent(text)}`);
}
