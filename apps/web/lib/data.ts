import "server-only";
import fs from "node:fs";
import path from "node:path";

export type Section = { n: string; num: string; heading: string; part: string; chapter: string; text: string[]; footnotes: { mark: string; text: string }[]; status: "in_force" | "omitted" };
export type ActMeta = { slug: string; titleBn: string; titleOriginal: string; lang: "bn" | "en" | "mixed"; unit: string; checkedAt: string; count: number };
export type Act = Omit<ActMeta, "count"> & { id: number; sourceUrl: string; scheduleMissing: boolean; sections: Section[] };

const DIR = path.join(process.cwd(), "data");
const cache = new Map<string, Act>();

export const acts = (): ActMeta[] => JSON.parse(fs.readFileSync(path.join(DIR, "acts.json"), "utf8"));
export function act(slug: string): Act | null {
  if (!cache.has(slug)) {
    const file = path.join(DIR, "acts", `${path.basename(slug)}.json`);
    if (!fs.existsSync(file)) return null;
    cache.set(slug, JSON.parse(fs.readFileSync(file, "utf8")));
  }
  return cache.get(slug)!;
}
