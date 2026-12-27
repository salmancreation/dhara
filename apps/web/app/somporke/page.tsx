import type { Metadata } from "next";
export const metadata: Metadata = { title: "সম্পর্কে ও গোপনীয়তা" };
export default function Page() {
  return (
    <div className="wrap max-w-3xl space-y-3 py-6">
      <h1 className="text-3xl font-bold">ধারা সম্পর্কে</h1>
      <p>ধারা বাংলাদেশের আইন সহজে খুঁজে পড়ার একটি উদ্যোগ। এটি উকিলের বিকল্প নয় এবং সরকারি কোনো সেবা নয়।</p>
      <h2 className="pt-4 text-xl font-bold">এখন যা বেটা অবস্থায়</h2>
      <p>কোনো লেখা এখনো আইনজীবী যাচাই করেননি। AI উত্তর বন্ধ। বেশির ভাগ ধারার সহজ বাংলা এখনো তৈরি হয়নি। তফসিলগুলো যুক্ত হয়নি।</p>
      <h2 className="pt-4 text-xl font-bold">উৎস</h2>
      <p>আইনের মূল লেখা ও সংশোধনের টীকা <a className="text-primary underline" href="http://bdlaws.minlaw.gov.bd/">bdlaws.minlaw.gov.bd</a> থেকে নেওয়া। ভুল চোখে পড়লে সরকারি লেখাই প্রামাণ্য।</p>
      <h2 className="pt-4 text-xl font-bold">গোপনীয়তা</h2>
      <p>লগইন নেই, বিজ্ঞাপন নেই, ট্র্যাকিং নেই। আপনার সার্চ এই ডিভাইসেই হয়। তবে সার্চের লেখা পাতার ঠিকানায় থাকে, তাই ব্রাউজারের ইতিহাসে থেকে যেতে পারে। সংরক্ষিত ধারা শুধু আপনার ফোনে থাকে। “Google অনুবাদে পড়ুন” চাপলে শুধু ওই ধারার লেখা Google-এর কাছে যায়।</p>
    </div>
  );
}
