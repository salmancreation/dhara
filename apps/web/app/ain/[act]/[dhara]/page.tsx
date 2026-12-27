import Link from "next/link";
import { notFound } from "next/navigation";
import { act as load, acts } from "@/lib/data";
import { bnDate, bnNum } from "@/lib/format";
import { Reader } from "@/components/Reader";
import plain from "../../../../../../content/plain.json";

type Props = { params: Promise<{ act: string; dhara: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => acts().flatMap((a) => load(a.slug)!.sections.map((s) => ({ act: a.slug, dhara: s.n })));
export async function generateMetadata({ params }: Props) {
  const p = await params;
  const a = load(p.act);
  const s = a?.sections.find((x) => x.n === p.dhara);
  return { title: a && s ? `${a.titleBn}, ${a.unit} ${bnNum(s.num)}` : undefined, description: s?.heading };
}

export default async function Page({ params }: Props) {
  const p = await params;
  const a = load(p.act);
  const i = a?.sections.findIndex((x) => x.n === p.dhara) ?? -1;
  if (!a || i < 0) notFound();
  const s = a.sections[i];
  const prev = a.sections[i - 1];
  const next = a.sections[i + 1];
  const key = `${a.slug}/${s.n}`;
  return (
    <article className="wrap max-w-3xl py-5">
      <Link href={`/ain/${a.slug}/`} className="inline-block py-2 font-semibold text-primary">‹ {a.titleBn}</Link>
      <header className="mt-1">
        <p className="numeral text-6xl" style={{ fontSize: "3.75rem" }}><span className="sr-only">{a.unit} </span>{bnNum(s.num)}</p>
        <h1 className="mt-1 text-2xl font-bold" lang={a.lang === "en" ? "en" : "bn"}>{s.heading || a.titleBn}</h1>
        <p className="mt-2 flex flex-wrap items-center gap-2 text-sm">
          <span className={`chip ${s.status === "omitted" ? "text-danger" : "text-verified"}`}>{s.status === "omitted" ? "বাদ দেওয়া বা রহিত" : "কার্যকর (সরকারি সাইট অনুযায়ী)"}</span>
          <span className="text-muted">মিলিয়ে দেখা {bnDate(a.checkedAt)}</span>
        </p>
        {(s.part || s.chapter) && <p className="mt-1 text-sm text-muted">{[s.part, s.chapter].filter(Boolean).join(" · ")}</p>}
      </header>

      <Reader key={key} lang={a.lang} original={s.text} plain={(plain as Record<string, { heading: string; text: string[]; partial?: boolean }>)[key] ?? null}
        item={{ href: `/ain/${key}/`, title: `${a.titleBn}, ${a.unit} ${bnNum(s.num)}` }} />

      {s.footnotes.length > 0 && (
        <details className="mt-3 rounded-[10px] bg-surface px-4">
          <summary className="min-h-12 cursor-pointer py-3 font-semibold text-caution">সংশোধনের ইতিহাস ({bnNum(String(s.footnotes.length))}টি)</summary>
          <ul className="space-y-2 pb-4" lang={a.lang === "bn" ? "bn" : "en"}>{s.footnotes.map((f, k) => <li key={k}><b>{f.mark}.</b> {f.text}</li>)}</ul>
        </details>
      )}
      <p className="mt-4"><a className="font-semibold text-primary underline" href={a.sourceUrl} rel="noreferrer">সরকারি সাইটে মূল আইন দেখুন</a></p>
      <p className="mt-2 text-sm text-muted">এটি আইনি তথ্য, আইনি পরামর্শ নয়। বিরোধ হলে সরকারি মূল লেখাই প্রামাণ্য।</p>
      <nav aria-label="আগের ও পরের ধারা" className="mt-6 flex justify-between gap-3">
        {prev ? <Link className="btn btn-soft" prefetch={false} href={`/ain/${a.slug}/${prev.n}/`}>‹ {a.unit} {bnNum(prev.num)}</Link> : <span />}
        {next && <Link className="btn btn-soft" prefetch={false} href={`/ain/${a.slug}/${next.n}/`}>{a.unit} {bnNum(next.num)} ›</Link>}
      </nav>
    </article>
  );
}
