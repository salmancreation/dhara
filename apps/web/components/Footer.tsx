import Link from "next/link";
import { Logo } from "./Logo";
import help from "../../../content/help_contacts.json";
import { toBnDigits } from "@dhara/core";

export function Footer() {
  return (
    <footer className="mt-16 bg-deep pb-24 text-white md:pb-8">
      <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="block h-6 w-full bg-bg" aria-hidden="true">
        <path d="M0 14C60 2 130 2 200 12s140 12 200-2V24H0Z" fill="var(--deep)" />
      </svg>
      <div className="wrap grid gap-8 pt-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-2 text-flow">নিজের ভাষায় নিজের অধিকার</p>
          <p className="mt-3 max-w-md text-sm opacity-85">এটি আইনি তথ্য, আইনি পরামর্শ নয়। বেটা সংস্করণ: কোনো লেখা এখনো আইনজীবী যাচাই করেননি। প্রয়োজনে মূল সরকারি লেখা দেখুন।</p>
        </div>
        <ul className="space-y-1">
          <li className="font-bold">পাতা</li>
          <li><Link className="inline-block py-1.5 hover:underline" href="/ain/">আইনের বই</Link></li>
          <li><Link className="inline-block py-1.5 hover:underline" href="/sahajjo/">সাহায্য</Link></li>
          <li><Link className="inline-block py-1.5 hover:underline" href="/somporke/">সম্পর্কে ও গোপনীয়তা</Link></li>
        </ul>
        <ul className="space-y-1">
          <li className="font-bold">জরুরি নম্বর</li>
          {help.hotlines.map((h) => (
            <li key={h.phone}><a className="inline-block py-1.5 hover:underline" href={`tel:${h.phone}`}>{toBnDigits(h.phone)} · {h.name}</a></li>
          ))}
        </ul>
      </div>
      <p className="wrap mt-8 text-sm opacity-75">আইনের মূল লেখার উৎস: <a className="underline" href="http://bdlaws.minlaw.gov.bd/">bdlaws.minlaw.gov.bd</a>। © {toBnDigits(2026)} ধারা</p>
    </footer>
  );
}
