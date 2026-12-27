import { parseSectionQuery } from "./query";
import { BOOSTS, SYNONYMS } from "./synonyms";
import { normalize } from "./text";

export type IndexedSection = {
  /** act slug */ a: string;
  /** normalized number */ n: string;
  /** heading */ h: string;
  /** search text (lowercase অংশ) */ t: string;
  /** status: শুধু রহিত/বাদ হলে থাকে */ x?: 1;
};

export type Hit = { section: IndexedSection; score: number };

const STOP = new Set(
  "আমি আমার আমাকে কি কী করব করবো করতে হলে হয় না যে এই ও বা এবং তার তাকে কেন কোথায় দিচ্ছে দিলে গেলে ki korbo korte amar ami na the of a an to is my me what how do i if".split(" "),
);

export function expand(query: string): { words: string[]; terms: string[] } {
  const q = normalize(query);
  const words = q.split(/[\s,.?!।;:'"()]+/).filter((w) => w.length > 1 && !STOP.has(w));
  const terms = SYNONYMS.filter(([re]) => re.test(q)).flatMap(([, t]) => t.map(normalize));
  return { words, terms: [...new Set(terms)] };
}

export function searchSections(query: string, index: IndexedSection[], limit = 20): Hit[] {
  const ref = parseSectionQuery(query);
  if (ref) {
    // আইনের নাম না দিলে বেশি খোঁজা আইনগুলো আগে
    const order = ["penal-code", "crpc", "constitution"];
    const rank = (a: string) => (order.indexOf(a) + 1 || order.length + 1);
    return index
      .filter((s) => s.n === ref.number && (!ref.act || s.a === ref.act))
      .sort((x, y) => rank(x.a) - rank(y.a))
      .slice(0, limit)
      .map((section) => ({ section, score: 1000 }));
  }

  const q = normalize(query);
  const { words, terms } = expand(query);
  if (!words.length && !terms.length) return [];
  const boosted = BOOSTS.filter(([re]) => re.test(q)).flatMap(([, ids]) => ids);

  // বিরল শব্দের ওজন বেশি (IDF)
  const all = [...new Set([...words, ...terms])];
  const weight = new Map(
    all.map((w) => {
      const df = index.reduce((c, s) => c + (s.t.includes(w) || s.h.toLowerCase().includes(w) ? 1 : 0), 0);
      return [w, df ? Math.log(1 + index.length / df) : 0];
    }),
  );

  const hits: Hit[] = [];
  for (const section of index) {
    const heading = section.h.toLowerCase();
    let score = 0;
    for (const w of all) {
      const factor = words.includes(w) ? 1 : 0.7;
      if (heading.includes(w)) score += 3 * factor * weight.get(w)!;
      else if (section.t.includes(w)) score += factor * weight.get(w)!;
    }
    const b = boosted.indexOf(`${section.a}/${section.n}`);
    if (b >= 0) score += 100 - b;
    if (section.x) score *= 0.3;
    if (score > 2) hits.push({ section, score });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
