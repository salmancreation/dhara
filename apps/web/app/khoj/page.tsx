import { Suspense } from "react";
import type { Metadata } from "next";
import { acts } from "@/lib/data";
import Results from "./Results";

export const metadata: Metadata = { title: "খুঁজুন" };
export default function Page() {
  return <Suspense fallback={<p className="wrap py-6">আইনের বইয়ে খুঁজছি…</p>}><Results acts={acts()} /></Suspense>;
}
