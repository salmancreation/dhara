import type { Metadata } from "next";
import help from "../../../../content/help_contacts.json";
import { Hotlines } from "@/components/Hotlines";
import { bnDate } from "@/lib/format";

export const metadata: Metadata = { title: "সাহায্য" };
export default function Page() {
  return (
    <div className="wrap max-w-3xl py-6">
      <h1 className="text-3xl font-bold">সাহায্য নিন</h1>
      <p className="mb-4 text-muted">নম্বরে চাপলেই ফোন যাবে। মিলিয়ে দেখা {bnDate(help.verifiedAt)}।</p>
      <Hotlines />
      <h2 className="mt-8 text-xl font-bold">বিনামূল্যে উকিল</h2>
      <p className="mt-2">প্রতিটি জেলা জজ আদালতে জেলা লিগ্যাল এইড অফিস আছে। উকিল রাখার সামর্থ্য না থাকলে সেখানে আবেদন করতে পারেন। আপনার জেলার অফিসের ঠিকানা জানতে ১৬৬৯৯-এ ফোন করুন।</p>
      <h2 className="mt-8 text-xl font-bold">ফোন করার আগে লিখে রাখুন</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>কী হয়েছে, কবে ও কোথায়</li>
        <li>আপনার হাতে কোন কাগজ বা প্রমাণ আছে</li>
        <li>থানায় বা আদালতে আগে গিয়ে থাকলে কী বলেছে</li>
      </ul>
    </div>
  );
}
