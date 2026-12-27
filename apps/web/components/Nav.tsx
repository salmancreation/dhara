"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/", label: "হোম", d: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
  { href: "/ain/", label: "আইনের বই", d: "M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11" },
  { href: "/sahajjo/", label: "সাহায্য", d: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 8v8M8 12h8" },
  { href: "/songrokkhito/", label: "সংরক্ষিত", d: "M7 4h10v16l-5-4-5 4z" },
];

export function Nav({ place }: { place: "top" | "bottom" }) {
  const path = usePathname();
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  const bottom = place === "bottom";
  return (
    <nav aria-label="প্রধান মেনু" className={bottom ? "fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] md:hidden" : "hidden gap-1 md:flex"}>
      {ITEMS.map((i) => (
        <Link key={i.href} href={i.href} aria-current={active(i.href) ? "page" : undefined}
          className={`relative flex min-h-14 flex-col items-center justify-center text-sm font-semibold md:min-h-12 md:px-3 md:text-base ${active(i.href) ? "text-primary" : "text-muted"}`}>
          {bottom && (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={i.d} /></svg>
          )}
          {i.label}
          <span className={`absolute h-[3px] rounded-full bg-primary transition-all duration-200 ${bottom ? "top-0" : "bottom-0"} ${active(i.href) ? "w-10" : "w-0"}`} />
        </Link>
      ))}
    </nav>
  );
}
