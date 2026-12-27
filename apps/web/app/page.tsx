import Link from "next/link";
import { SearchBox } from "@/components/SearchBox";
import { TopicGrid } from "@/components/TopicGrid";

const COMMON = ["থানা জিডি না নিলে কী করব?", "ধারের টাকা ফেরত না দিলে?", "পুলিশ ধরে নিয়ে গেছে, কী করব?", "স্বামী ভরণপোষণ দেয় না", "৫৪ ধারা"];

export default function Home() {
  return (
    <>
      <section className="bg-deep text-white">
        <div className="wrap grid items-center gap-6 py-8 md:grid-cols-[1.4fr_1fr] md:py-14">
          <div>
            <h1 className="text-3xl font-bold md:text-5xl">কী হয়েছে, বলুন</h1>
            <svg viewBox="0 0 200 26" className="mt-1 mb-4 h-6 w-48" aria-hidden="true">
              <path className="draw" pathLength={1} d="M2 5H198" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />
              <path className="draw draw-2" pathLength={1} d="M40 5V14C40 25 75 22 100 15S160 8 196 18" stroke="var(--flow)" strokeWidth="3" strokeLinecap="round" fill="none" />
            </svg>
            <p className="mb-5 max-w-lg text-lg opacity-90">নিজের ভাষায় লিখুন। আইনের যে ধারায় কথাটা আছে, তার মূল লেখা দেখুন।</p>
            <SearchBox />
            <p className="mt-2 text-sm opacity-80">নাম বা এনআইডি নম্বর লিখবেন না।</p>
          </div>
          <svg viewBox="0 0 320 240" className="hidden w-full md:block" role="img" aria-label="প্রশ্ন থেকে আইনের ধারায় পৌঁছানোর পথ">
            <path className="draw draw-2" pathLength={1} d="M30 30C190 20 260 70 160 120S90 215 290 208" fill="none" stroke="var(--flow)" strokeWidth="6" strokeLinecap="round" />
            {[[30, 30, "সমস্যা"], [160, 120, "ধারা"], [290, 208, "পরের ধাপ"]].map(([x, y, t]) => (
              <g key={t as string}>
                <circle cx={x} cy={y} r="11" fill="#fff" />
                <text x={Number(x) > 250 ? 286 : Number(x) < 60 ? 18 : Number(x) + 20} y={Number(x) > 250 ? Number(y) - 22 : Number(x) < 60 ? Number(y) + 36 : Number(y) + 6} textAnchor={Number(x) > 250 ? "end" : "start"} fill="#fff" fontSize="18" fontWeight="600">{t}</text>
              </g>
            ))}
          </svg>
        </div>
      </section>
      <div className="wrap">
        <h2 className="mt-8 mb-4 text-2xl font-bold">অথবা বিষয় বেছে নিন</h2>
        <TopicGrid />
        <h2 className="mt-10 mb-2 text-2xl font-bold">অনেকে জানতে চান</h2>
        <ul>
          {COMMON.map((q) => (
            <li key={q}><Link className="row justify-between" href={`/khoj/?q=${encodeURIComponent(q)}`}><span>{q}</span><span aria-hidden="true" className="text-primary">›</span></Link></li>
          ))}
        </ul>
      </div>
    </>
  );
}
