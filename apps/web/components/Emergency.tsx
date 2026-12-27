"use client";
import { useRef } from "react";
import { Hotlines } from "./Hotlines";

export function Emergency() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="btn bg-danger text-on-danger" onClick={() => ref.current?.showModal()}>জরুরি</button>
      <dialog ref={ref} className="sheet" aria-label="জরুরি নম্বর" onClick={(e) => e.target === ref.current && ref.current.close()}>
        <h2 className="mb-1 text-xl font-bold">জরুরি সাহায্য</h2>
        <p className="mb-4 text-muted">নম্বরে চাপলেই ফোন যাবে।</p>
        <Hotlines />
        <form method="dialog" className="mt-4"><button className="btn btn-soft w-full">বন্ধ করুন</button></form>
      </dialog>
    </>
  );
}
