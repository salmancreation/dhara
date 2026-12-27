"use client";
import { useEffect, useState } from "react";
import { BASE } from "@/lib/base";

export function Pwa() {
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    const sync = () => setOffline(!navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") navigator.serviceWorker.register(`${BASE}/sw.js`);
    return () => { window.removeEventListener("online", sync); window.removeEventListener("offline", sync); };
  }, []);
  return offline ? <p role="status" className="bg-surface px-4 py-2 text-center text-sm text-caution">ইন্টারনেট নেই। জরুরি নম্বর ও আগে খোলা পাতা দেখতে পারবেন।</p> : null;
}
