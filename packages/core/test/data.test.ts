import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { searchSections, toBnDigits, type IndexedSection } from "../src";

const file = new URL("../../../apps/web/public/data/index.json", import.meta.url);

describe.skipIf(!existsSync(file))("আসল আইনের ডেটায় সার্চ", () => {
  const index: IndexedSection[] = JSON.parse(readFileSync(file, "utf8"));
  const cases: [string, string][] = [];
  const picks: [string, string, number[]][] = [
    ["crpc", "crpc", [46, 54, 61, 154, 155, 167, 496, 497, 498, 561]],
    ["penal-code", "দণ্ডবিধি", [96, 302, 323, 379, 406, 420, 499, 500, 506, 509]],
    ["constitution", "সংবিধান", [27, 31, 32, 33, 35]],
    ["evidence-act", "সাক্ষ্য আইন", [3, 24, 25, 27, 101]],
  ];
  for (const [slug, name, nums] of picks)
    for (const n of nums) cases.push([`${name} ${n}`, `${slug}/${n}`], [`${name} ${toBnDigits(n)} ধারা`, `${slug}/${n}`]);

  it(`${cases.length}টি ধারা-নম্বর প্রশ্নে প্রথম ফল ঠিক`, () => {
    const wrong = cases.filter(([q, want]) => {
      const top = searchSections(q, index)[0]?.section;
      // ডেটায় অক্ষরসহ রূপ থাকলে (যেমন 561a) মূল নম্বরটি না-ও থাকতে পারে
      return `${top?.a}/${top?.n}` !== want && index.some((s) => `${s.a}/${s.n}` === want);
    });
    expect(wrong).toEqual([]);
    expect(cases.length).toBeGreaterThanOrEqual(50);
  });

  it.each([
    ["police dhore niye gele ki korbo", "crpc/54"],
    ["পুলিশ ধরে নিয়ে গেছে, কী করব?", "crpc/54"],
    ["থানা জিডি না নিলে কী করব?", "crpc/154"],
    ["cheque bounce", "negotiable-instruments/138"],
    ["জামিন কীভাবে পাওয়া যায়", "crpc/496"],
  ])("%s → প্রথম ৫টিতে %s", (q, want) => {
    expect(searchSections(q, index, 5).map((h) => `${h.section.a}/${h.section.n}`)).toContain(want);
  });
});
