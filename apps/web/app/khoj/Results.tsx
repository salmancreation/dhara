"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { detectRisk, searchSections, type IndexedSection } from "@dhara/core";
import { SearchBox } from "@/components/SearchBox";
import { Hotlines } from "@/components/Hotlines";
import { BASE } from "@/lib/base";
import { bnNum } from "@/lib/format";
import topics from "../../../../content/topics.json";

type Act = { slug: string; titleBn: string; titleOriginal: string; unit: string };
const RISK = {
  self_harm: { text: "আপনি একা নন। এখনই কারও সঙ্গে কথা বলুন, জরুরি হলে ৯৯৯-এ ফোন করুন।", only: ["999"] },
  child: { text: "শিশু বিপদে থাকলে আগে ফোন করুন।", only: ["999", "1098", "109"] },
  violence: { text: "মারধর বা হুমকি থাকলে আগে নিরাপদ হোন, তারপর ফোন করুন।", only: ["999", "109"] },
  detention: { text: "কাউকে আটক করা হলে বিনামূল্যের আইনি সহায়তা নিতে পারেন।", only: ["16699", "999"] },
} as const;

export default function Results({ acts }: { acts: Act[] }) {
  const q = useSearchParams().get("q") ?? "";
  const router = useRouter();
  const [index, setIndex] = useState<IndexedSection[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [shown, setShown] = useState({ q: "", n: 10 });

  useEffect(() => {
    fetch(`${BASE}/data/index.json`).then((r) => (r.ok ? r.json() : Promise.reject())).then(setIndex).catch(() => setFailed(true));
  }, []);

  const hits = useMemo(() => (index && q ? searchSections(q, index, 40) : []), [index, q]);
  const byAct = new Map(acts.map((a) => [a.slug, a]));
  const risk = q ? detectRisk(q) : null;
  const lower = q.trim().toLowerCase();
  const actHits = lower.length > 2 ? acts.filter((a) => a.titleBn.includes(lower) || a.titleOriginal.toLowerCase().includes(lower)) : [];
  const limit = shown.q === q ? shown.n : 10;

  return (
    <div className="wrap max-w-3xl py-5">
      <h1 className="sr-only">সার্চের ফল</h1>
      <SearchBox key={q} initial={q} onSearch={(v) => router.push(`/khoj/?q=${encodeURIComponent(v)}`)} />

      {risk && (
        <section aria-label="জরুরি সাহায্য" className="rise mt-4 rounded-[10px] border-2 border-danger p-3">
          <p className="mb-2 font-bold text-danger">{RISK[risk].text}</p>
          <Hotlines only={[...RISK[risk].only]} />
        </section>
      )}

      <p role="status" className="mt-4 text-muted">
        {!q ? "সমস্যা বা ধারা নম্বর লিখুন।" : failed ? "সার্চ লোড হয়নি। ইন্টারনেট দেখে পাতাটি আবার খুলুন।" : !index ? "আইনের বইয়ে খুঁজছি…" : hits.length ? "যে ধারাগুলোতে মিল পাওয়া গেছে:" : ""}
      </p>

      {q && index && !hits.length && (
        <section className="rise rounded-[10px] bg-surface p-4">
          <p className="mb-3 font-semibold">এ বিষয়ে নিশ্চিত উত্তর পাইনি। ভুল বলার চেয়ে আপনাকে সঠিক জায়গায় পাঠানো ভালো।</p>
          <Hotlines only={["16699"]} />
          <Link href="/sahajjo/" className="btn btn-primary mt-3">অন্য সাহায্য দেখুন</Link>
        </section>
      )}

      <ul>
        {hits.slice(0, limit).map(({ section: s }) => (
          <li key={`${s.a}/${s.n}`} className="rise">
            <Link href={`/ain/${s.a}/${s.n}/`} className="row">
              <span className="numeral">{bnNum(s.n.toUpperCase())}</span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug">{s.h}</span>
                <span className="block text-sm text-muted">{byAct.get(s.a)?.titleBn} {s.x ? "· বাদ দেওয়া হয়েছে" : ""}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {hits.length > limit && <button type="button" className="btn btn-soft mt-4 w-full" onClick={() => setShown({ q, n: limit + 10 })}>আরও দেখুন</button>}

      {actHits.length > 0 && (
        <>
          <h2 className="mt-6 text-xl font-bold">আইন</h2>
          <ul>{actHits.map((a) => <li key={a.slug}><Link className="row" href={`/ain/${a.slug}/`}>{a.titleBn}</Link></li>)}</ul>
        </>
      )}

      {!q && <ul className="mt-2">{topics.flatMap((t) => t.questions.slice(0, 1)).map((s) => <li key={s}><Link className="row" href={`/khoj/?q=${encodeURIComponent(s)}`}>{s}</Link></li>)}</ul>}
      {hits.length > 0 && <p className="mt-6 text-sm text-muted">এটি শব্দের মিল ধরে সার্চ, আইনি পরামর্শ নয়। ধারাটি আপনার ঘটনায় খাটে কি না, ১৬৬৯৯-এ জিজ্ঞেস করুন। AI উত্তর এখন বন্ধ।</p>}
    </div>
  );
}
