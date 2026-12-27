import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap py-16 text-center">
      <h1 className="text-2xl font-bold">পাতাটি পাওয়া যায়নি</h1>
      <p className="mt-2 text-muted">ধারা নম্বর বা সমস্যা লিখে খুঁজে দেখুন।</p>
      <Link href="/khoj/" className="btn btn-primary mt-4">খুঁজুন</Link>
    </div>
  );
}
