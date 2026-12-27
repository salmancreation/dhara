"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchBox({ initial = "", onSearch }: { initial?: string; onSearch?: (q: string) => void }) {
  const router = useRouter();
  const [q, setQ] = useState(initial);
  return (
    <form role="search" className="flex gap-2 rounded-[14px] bg-bg p-1.5 text-ink ring-1 ring-line focus-within:ring-2 focus-within:ring-primary"
      onSubmit={(e) => { e.preventDefault(); const v = q.trim(); if (!v) return; if (onSearch) onSearch(v); else router.push(`/khoj/?q=${encodeURIComponent(v)}`); }}>
      <label className="sr-only" htmlFor="q">আপনার সমস্যা বা ধারা নম্বর লিখুন</label>
      <input id="q" type="search" enterKeyHint="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="যেমন: বেতন দিচ্ছে না"
        className="min-h-12 w-full min-w-0 bg-transparent px-3 text-lg outline-none" />
      <button type="submit" className="btn btn-primary shrink-0">খুঁজুন</button>
    </form>
  );
}
