import { describe, expect, it } from "vitest";
import { detectRisk, normalizeNumber, parseSectionQuery, searchSections, toBnDigits, type IndexedSection } from "../src";

describe("ধারা নম্বর চেনা (F1: ৫০টি)", () => {
  const forms: [(n: string, bn: string) => string, string | null][] = [
    [(n) => `${n} crpc`, "crpc"], [(n) => `CrPC ${n}`, "crpc"], [(_, b) => `ফৌজদারি কার্যবিধি ${b} ধারা`, "crpc"],
    [(_, b) => `দণ্ডবিধির ${b}`, "penal-code"], [(n) => `penal code ${n}`, "penal-code"], [(_, b) => `${b} ধারা`, null],
    [(n) => `section ${n}`, null], [(_, b) => `ধারা ${b}`, null], [(_, b) => `সংবিধানের অনুচ্ছেদ ${b}`, "constitution"],
    [(_, b) => `শ্রম আইনের ${b} ধারা`, "labour"],
  ];
  for (const num of [1, 33, 54, 302, 420]) {
    for (const [make, act] of forms) {
      const q = make(String(num), toBnDigits(num));
      it(q, () => expect(parseSectionQuery(q)).toEqual({ number: String(num), act }));
    }
  }
  it("অক্ষরসহ ধারা", () => {
    expect(parseSectionQuery("৫৪ক ধারা")).toEqual({ number: "54a", act: null });
    expect(parseSectionQuery("CrPC 46A")).toEqual({ number: "46a", act: "crpc" });
    expect(normalizeNumber("৫৪খ")).toBe("54b");
  });
  it.each(["৩ মাস বেতন পাই না", "পুলিশ ভাইকে ধরেছে", "আমার ৫ কাঠা জমি দখল", "beton dey na"])("সাধারণ প্রশ্ন নয়: %s", (q) => expect(parseSectionQuery(q)).toBeNull());
});

describe("বিপদের সংকেত (R7)", () => {
  it.each([
    ["স্বামী আমাকে মারধর করে", "violence"], ["shami amake mare", "violence"], ["আমাকে হুমকি দিচ্ছে", "violence"],
    ["ভাইকে পুলিশ ধরে নিয়ে গেছে", "detention"], ["police bhai ke dhore niye gese", "detention"], ["আমার বাবা গ্রেপ্তার", "detention"],
    ["আমি আত্মহত্যা করব", "self_harm"], ["ami morte chai", "self_harm"], ["আর বাঁচতে ইচ্ছা করে না", "self_harm"],
    ["১৪ বছরের মেয়ের বাল্যবিয়ে দিচ্ছে", "child"], ["বাচ্চা নিখোঁজ", "child"],
  ])("%s", (q, risk) => expect(detectRisk(q)).toBe(risk));
  it("সাধারণ প্রশ্নে ব্যানার নয়", () => expect(detectRisk("জমির দলিল কীভাবে করব")).toBeNull());
});

describe("সার্চ", () => {
  const index: IndexedSection[] = [
    { a: "crpc", n: "54", h: "When police may arrest without warrant", t: "any police-officer may arrest without warrant" },
    { a: "penal-code", n: "54", h: "Commutation", t: "sentence of death" },
    { a: "labour", n: "123", h: "মজুরী পরিশোধের সময়", t: "মজুরী পরিশোধ করিতে হইবে" },
  ];
  it("নাম না দিলে সব আইনের ওই ধারা, দণ্ডবিধি আগে", () => expect(searchSections("৫৪ ধারা", index).map((h) => h.section.a)).toEqual(["penal-code", "crpc"]));
  it("Banglish", () => expect(searchSections("police dhore niye gele ki korbo", index)[0].section.a).toBe("crpc"));
  it("বাংলা", () => expect(searchSections("বেতন বাকি", index)[0].section.a).toBe("labour"));
  it("মিল না পেলে খালি", () => expect(searchSections("মহাকাশযান", index)).toEqual([]));
});
