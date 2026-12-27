"use client";
import { useState, useSyncExternalStore } from "react";
import { toBnDigits, translateLinks } from "@dhara/core";
import glossary from "../../../content/glossary/terms.json";
import { read, subscribe, toggle, type Saved } from "@/lib/saved";

type Plain = { heading: string; text: string[]; partial?: boolean } | null;

function Glossed({ text }: { text: string }) {
  const terms = glossary.flatMap(([en, bn, why]) => [{ t: en, why: `${bn}: ${why}` }, { t: bn, why }]);
  const re = new RegExp(`(${terms.map((x) => x.t).sort((a, b) => b.length - a.length).join("|")})`, "gi");
  return text.split(re).map((part, i) => {
    const hit = i % 2 ? terms.find((x) => x.t.toLowerCase() === part.toLowerCase()) : null;
    return hit ? <Term key={i} word={part} why={hit.why} /> : part;
  });
}

function GoogleTranslate({ original, note }: { original: string[]; note: string }) {
  const links = translateLinks(original);
  return (
    <div className="rounded-[10px] bg-surface p-4">
      <p className="mb-3">{note}</p>
      <div className="flex flex-wrap gap-2">
        {links.map((href, i) => (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Google অনুবাদে পড়ুন{links.length > 1 ? ` (অংশ ${toBnDigits(i + 1)})` : ""}
          </a>
        ))}
      </div>
      <p className="mt-3 text-sm text-caution">যন্ত্রের অনানুষ্ঠানিক অনুবাদ, কেউ যাচাই করেননি। “না”, “ব্যতীত” বা শর্ত উল্টে যেতে পারে। বিরোধ হলে মূল আইনই প্রামাণ্য।</p>
    </div>
  );
}

function Term({ word, why }: { word: string; why: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="cursor-help underline decoration-dotted underline-offset-4" aria-expanded={open} onClick={() => setOpen(!open)}>{word}</button>
      {open && <span className="rise my-1 block rounded-[10px] bg-surface p-2 font-sans text-base">{why}</span>}
    </>
  );
}

export function Reader({ item, lang, original, plain }: { item: Omit<Saved, "text">; lang: string; original: string[]; plain: Plain }) {
  const tabs = lang === "bn" ? (["সহজ বাংলা", "মূল আইন"] as const) : (["সহজ বাংলা", "অনুবাদ", "মূল আইন"] as const);
  const [tab, setTab] = useState<string>("মূল আইন");
  const [size, setSize] = useState(18);
  const [note, setNote] = useState("");
  const saved = useSyncExternalStore(subscribe, read, () => "[]");
  const isSaved = saved.includes(`"href":"${item.href}"`);

  async function share() {
    const url = location.href;
    try {
      if (navigator.share) await navigator.share({ title: item.title, url });
      else { await navigator.clipboard.writeText(url); setNote("লিংক কপি হয়েছে"); }
    } catch { /* ব্যবহারকারী বাতিল করেছেন */ }
  }
  async function copy() {
    await navigator.clipboard.writeText(`${item.title}\n\n${original.join("\n")}\n\n${location.href}`);
    setNote("লেখা কপি হয়েছে");
  }

  return (
    <div style={{ "--reading": `${size}px` } as React.CSSProperties}>
      <div role="tablist" aria-label="লেখার ধরন" className="relative mt-4 grid rounded-[10px] bg-surface p-1" style={{ gridTemplateColumns: `repeat(${tabs.length},1fr)` }}>
        <span aria-hidden="true" className="absolute inset-y-1 left-1 rounded-[8px] bg-bg ring-1 ring-line transition-transform duration-200" style={{ width: `calc((100% - .5rem)/${tabs.length})`, transform: `translateX(${tabs.indexOf(tab as never) * 100}%)` }} />
        {tabs.map((t) => (
          <button key={t} role="tab" type="button" aria-selected={tab === t} onClick={() => setTab(t)} className="relative min-h-12 font-semibold">{t}</button>
        ))}
      </div>

      <div role="tabpanel" key={tab} className="rise mt-4">
        {tab === "মূল আইন" && (
          <div className="law-text" lang={lang === "en" ? "en" : "bn"}>
            {original.map((p, i) => <p key={i}><Glossed text={p} /></p>)}
          </div>
        )}
        {tab === "সহজ বাংলা" && (plain ? (
          <>
            <p className="mb-3"><span className="chip text-caution">AI অনুবাদ · অনানুষ্ঠানিক অনুবাদ</span></p>
            <p className="mb-2 font-bold">{plain.heading}</p>
            <div className="law-text">{plain.text.map((p, i) => <p key={i}><Glossed text={p} /></p>)}</div>
            {plain.partial && <p className="text-caution">আরও শর্ত আছে, মূল আইন দেখুন।</p>}
          </>
        ) : lang === "bn" ? (
          <p className="rounded-[10px] bg-surface p-4">এই ধারার সহজ বাংলা এখনো তৈরি হয়নি। মূল আইন দেখুন, বা ১৬৬৯৯-এ ফোন করে বুঝে নিন।</p>
        ) : (
          <GoogleTranslate original={original} note="সহজ বাংলা এখনো তৈরি হয়নি। চাইলে Google-এর সাধারণ বাংলা অনুবাদ দেখতে পারেন; এটি সহজ করে লেখা নয়।" />
        ))}
        {tab === "অনুবাদ" && <GoogleTranslate original={original} note="নিজস্ব পূর্ণ অনুবাদ এখনো তৈরি হয়নি। বোতামে চাপলে এই ধারার লেখা Google Translate-এ খুলবে।" />}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary" aria-pressed={isSaved} onClick={() => toggle({ ...item, text: original })}>{isSaved ? "সংরক্ষিত আছে ✓" : "সংরক্ষণ করুন"}</button>
        <button type="button" className="btn btn-soft" onClick={share}>শেয়ার</button>
        <button type="button" className="btn btn-soft" onClick={copy}>কপি</button>
        <button type="button" className="btn btn-soft" aria-label="লেখা ছোট করুন" disabled={size <= 16} onClick={() => setSize(size - 2)}>অ−</button>
        <button type="button" className="btn btn-soft" aria-label="লেখা বড় করুন" disabled={size >= 24} onClick={() => setSize(size + 2)}>অ+</button>
      </div>
      <p role="status" className="min-h-6 text-sm text-verified">{note}</p>
    </div>
  );
}
