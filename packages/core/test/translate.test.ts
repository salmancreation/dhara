import { describe, expect, it } from "vitest";
import { translateLinks } from "../src";

const text = (url: string) => new URL(url).searchParams.get("text")!;

describe("Google অনুবাদের লিংক", () => {
  it("টীকার সংখ্যা বাদ যায়, শর্ত থাকে", () => {
    const [url] = translateLinks(["⁷⁴[54. A police-officer shall not arrest, unless required."]);
    expect(text(url)).toBe("[54. A police-officer shall not arrest, unless required.");
  });
  it("লম্বা ধারা ভাগ হয়, কোনো শব্দ হারায় না", () => {
    const paragraphs = ["alpha ".repeat(40).trim(), "beta ".repeat(10).trim(), "gamma"];
    const links = translateLinks(paragraphs, 100);
    expect(links.every((u) => text(u).length <= 100)).toBe(true);
    expect(links.map(text).join(" ").split(/\s+/)).toEqual(paragraphs.join(" ").split(/\s+/));
  });
});
