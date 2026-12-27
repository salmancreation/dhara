import { normalize, normalizeNumber, toEnDigits } from "./text";

/** আইনের ডাকনাম → slug। লম্বা নাম আগে মেলানো হয়। */
export const ACT_ALIASES: Record<string, string[]> = {
  constitution: ["সংবিধান", "constitution", "songbidhan"],
  "penal-code": ["দণ্ডবিধি", "দন্ডবিধি", "penal code", "penal", "dondobidhi", "pc", "bpc"],
  "police-act": ["পুলিশ আইন", "police act"],
  "evidence-act": ["সাক্ষ্য আইন", "evidence act", "evidence"],
  "contract-act": ["চুক্তি আইন", "contract act", "contract"],
  "specific-relief": ["সুনির্দিষ্ট প্রতিকার", "specific relief"],
  "transfer-of-property": ["সম্পত্তি হস্তান্তর", "transfer of property", "tp act"],
  crpc: ["ফৌজদারি কার্যবিধি", "ফৌজদারী কার্যবিধি", "কার্যবিধি ফৌজদারি", "crpc", "cr.p.c", "criminal procedure", "foujdari"],
  cpc: ["দেওয়ানি কার্যবিধি", "দেওয়ানী কার্যবিধি", "cpc", "civil procedure"],
  limitation: ["তামাদি আইন", "তামাদি", "limitation act", "limitation", "tamadi"],
  registration: ["নিবন্ধন আইন", "registration act"],
  "negotiable-instruments": ["negotiable instruments", "ni act", "এনআই অ্যাক্ট"],
  "muslim-family-laws": ["মুসলিম পারিবারিক আইন", "muslim family law", "mflo"],
  "muslim-marriage-registration": ["বিবাহ ও তালাক নিবন্ধন", "muslim marriages and divorces"],
  "nari-shishu": ["নারী ও শিশু নির্যাতন", "nari shishu"],
  "legal-aid": ["আইনগত সহায়তা", "legal aid act"],
  labour: ["শ্রম আইন", "labour act", "labour law", "labor law", "srom ain"],
  consumer: ["ভোক্তা অধিকার", "ভোক্তা", "consumer"],
  rti: ["তথ্য অধিকার", "right to information", "rti"],
  "domestic-violence": ["পারিবারিক সহিংসতা", "domestic violence"],
  dowry: ["যৌতুক নিরোধ", "dowry"],
  "family-courts": ["পারিবারিক আদালত", "family court"],
  cyber: ["সাইবার সুরক্ষা", "সাইবার", "cyber"],
};

const ALIASES = Object.entries(ACT_ALIASES)
  .flatMap(([slug, names]) => names.map((n) => [normalize(n), slug] as const))
  .sort((a, b) => b[0].length - a[0].length);

const FILLER = /^(আইনের|আইন|এর|র|ের|ধারা|ধারার|অনুচ্ছেদ|নং|নম্বর|section|sec|s|article|art|no|dhara|act|the|of|,|\.)$/;

export type SectionRef = { number: string; act: string | null };

/**
 * পুরো query যদি ধারা-নম্বরের অনুরোধ হয় ("৫৪ ধারা", "54 crpc", "দণ্ডবিধির ৪২০")
 * তবে ফেরত দেয়; সাধারণ প্রশ্ন ("৩ মাস বেতন পাই না") হলে null।
 */
export function parseSectionQuery(input: string): SectionRef | null {
  let q = toEnDigits(normalize(input)).replace(/[?।!()[\]:]/g, " ");
  let act: string | null = null;
  for (const [alias, slug] of ALIASES) {
    const boundary = /^[a-z. ]+$/.test(alias)
      ? new RegExp(`(^|[^a-z])${alias.replace(/\./g, "\\.")}($|[^a-z])`)
      : new RegExp(`${alias}(ের|র)?`);
    if (boundary.test(q)) {
      act = slug;
      q = q.replace(boundary, " ");
      break;
    }
  }
  const m = q.match(/(\d{1,4})\s?([a-z]{1,2}(?![a-z])|[ক-ঞ](?![ঀ-৿]))?/);
  if (!m) return null;
  const rest = q.replace(m[0], " ").split(/[\s\-]+/).filter(Boolean);
  if (rest.some((w) => !FILLER.test(w))) return null;
  return { number: normalizeNumber(m[1] + (m[2] ?? "")), act };
}
