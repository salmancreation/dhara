import Link from "next/link";
import { notFound } from "next/navigation";
import topics from "../../../../../content/topics.json";
import { acts } from "@/lib/data";
import { Hotlines } from "@/components/Hotlines";
import { QuickExit } from "@/components/QuickExit";
import { TopicIcon } from "@/components/TopicGrid";

type Props = { params: Promise<{ topic: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => topics.map((t) => ({ topic: t.slug }));
export async function generateMetadata({ params }: Props) {
  const slug = (await params).topic;
  return { title: topics.find((t) => t.slug === slug)?.title };
}

export default async function Page({ params }: Props) {
  const slug = (await params).topic;
  const t = topics.find((x) => x.slug === slug);
  if (!t) notFound();
  const list = acts().filter((a) => t.acts.includes(a.slug));
  return (
    <div className="wrap max-w-3xl py-6">
      <TopicIcon d={t.icon} />
      <h1 className="mt-2 text-3xl font-bold">{t.title}</h1>
      {t.quickExit && <><QuickExit /><Hotlines only={["999", "109", "1098"]} /></>}
      {t.note && <p className="mt-3 rounded-[10px] bg-surface p-3 text-caution">{t.note}</p>}
      <h2 className="mt-6 text-xl font-bold">সাধারণ প্রশ্ন</h2>
      <ul>{t.questions.map((q) => <li key={q}><Link className="row" href={`/khoj/?q=${encodeURIComponent(q)}`}>{q}</Link></li>)}</ul>
      <h2 className="mt-6 text-xl font-bold">যেসব আইনে খুঁজবেন</h2>
      <ul>{list.map((a) => <li key={a.slug}><Link className="row" href={`/ain/${a.slug}/`}>{a.titleBn}</Link></li>)}</ul>
      <p className="mt-6 rounded-[10px] bg-surface p-4">ধাপে ধাপে গাইড আইনজীবীর যাচাইয়ের পর এখানে প্রকাশ হবে।</p>
    </div>
  );
}
