import Link from "next/link";
import { notFound } from "next/navigation";
import { act as load, acts } from "@/lib/data";
import { bnDate, bnNum } from "@/lib/format";

type Props = { params: Promise<{ act: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => acts().map((a) => ({ act: a.slug }));
export async function generateMetadata({ params }: Props) {
  return { title: load((await params).act)?.titleBn };
}

export default async function Page({ params }: Props) {
  const a = load((await params).act);
  if (!a) notFound();
  const groups: { key: string; part: string; chapter: string; items: typeof a.sections }[] = [];
  for (const s of a.sections) {
    const key = s.part + s.chapter;
    if (groups.at(-1)?.key !== key) groups.push({ key, part: s.part, chapter: s.chapter, items: [] });
    groups.at(-1)!.items.push(s);
  }
  return (
    <div className="wrap max-w-3xl py-6">
      <h1 className="text-2xl font-bold md:text-3xl">{a.titleBn}</h1>
      <p className="text-sm text-muted">মিলিয়ে দেখা {bnDate(a.checkedAt)} · <a className="text-primary underline" href={a.sourceUrl} rel="noreferrer">সরকারি সাইটে দেখুন</a></p>
      {a.scheduleMissing && <p className="mt-3 rounded-[10px] bg-surface p-3 text-caution">এই আইনের তফসিল (সময়সীমার তালিকা) এখানে নেই। সময়সীমা জানতে আজই উকিল বা ১৬৬৯৯-এ কথা বলুন।</p>}
      {groups.map((g, i) => (
        <details key={i} open={groups.length < 4 || i === 0} className="mt-3 rounded-[10px] bg-surface px-3">
          <summary className="min-h-12 cursor-pointer py-3 font-semibold">{[g.chapter || g.part || "সব " + a.unit].join("")}<span className="ml-2 text-sm font-normal text-muted">{bnNum(g.items[0].num)}–{bnNum(g.items.at(-1)!.num)}</span></summary>
          <ul className="pb-2">
            {g.items.map((s) => (
              <li key={s.n}>
                <Link href={`/ain/${a.slug}/${s.n}/`} prefetch={false} className="row">
                  <span className="numeral">{bnNum(s.num)}</span>
                  <span className={s.status === "omitted" ? "text-muted" : ""}>{s.heading || s.text[0].slice(0, 90)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
