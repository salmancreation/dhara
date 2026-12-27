"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { parse, read, subscribe, toggle } from "@/lib/saved";

export default function List() {
  const items = parse(useSyncExternalStore(subscribe, read, () => "[]"));
  if (!items.length) return <div className="rounded-[10px] bg-surface p-5"><p className="mb-3">এখনো কিছু সংরক্ষণ করেননি। কোনো ধারা খুলে “সংরক্ষণ করুন” চাপুন।</p><Link href="/ain/" className="btn btn-primary">আইনের বই খুলুন</Link></div>;
  return (
    <ul>
      {items.map((s) => (
        <li key={s.href} className="rise border-b border-line py-3">
          <div className="flex items-center justify-between gap-3">
            <Link href={s.href} className="font-semibold text-primary">{s.title}</Link>
            <button type="button" className="btn btn-soft shrink-0" onClick={() => toggle(s)}>সরান</button>
          </div>
          {/* লেখা ডিভাইসেই থাকে, তাই ইন্টারনেট ছাড়াও পড়া যায় */}
          <details><summary className="min-h-12 cursor-pointer py-3 text-sm text-muted">লেখা পড়ুন</summary><div className="law-text">{s.text.map((p, i) => <p key={i}>{p}</p>)}</div></details>
        </li>
      ))}
    </ul>
  );
}
