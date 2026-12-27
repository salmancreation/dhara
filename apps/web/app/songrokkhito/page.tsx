import type { Metadata } from "next";
import List from "./List";
export const metadata: Metadata = { title: "সংরক্ষিত" };
export default function Page() {
  return (
    <div className="wrap max-w-3xl py-6">
      <h1 className="text-3xl font-bold">সংরক্ষিত ধারা</h1>
      <p className="mb-4 text-muted">শুধু এই ফোনে থাকে। অন্য কেউ ফোন দেখলে এগুলোও দেখতে পারবে।</p>
      <List />
    </div>
  );
}
