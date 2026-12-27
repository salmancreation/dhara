import Link from "next/link";
import type { Metadata } from "next";
import { acts } from "@/lib/data";
import { bnNum } from "@/lib/format";

export const metadata: Metadata = { title: "আইনের বই" };
export default function Page() {
  return (
    <div className="wrap max-w-3xl py-6">
      <h1 className="text-3xl font-bold">আইনের বই</h1>
      <p className="mb-4 text-muted">মূল লেখা সরকারি সাইট থেকে নেওয়া।</p>
      <ul>
        {acts().map((a) => (
          <li key={a.slug}>
            <Link href={`/ain/${a.slug}/`} className="row justify-between">
              <span><span className="block font-semibold">{a.titleBn}</span>{a.titleOriginal !== a.titleBn && <span className="block text-sm text-muted" lang={a.lang === "en" ? "en" : "bn"}>{a.titleOriginal}</span>}</span>
              <span className="shrink-0 text-sm text-muted">{bnNum(String(a.count))}টি {a.unit}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
