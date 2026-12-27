import Link from "next/link";
import topics from "../../../content/topics.json";

export function TopicIcon({ d }: { d: string }) {
  return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-primary"><path d={d} /></svg>;
}

export function TopicGrid() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {topics.map((t) => (
        <li key={t.slug}>
          <Link href={`/bishoy/${t.slug}/`} className="group flex h-full flex-col gap-2 rounded-[10px] bg-surface p-4 transition-transform duration-200 hover:-translate-y-1 active:scale-[.97]">
            <TopicIcon d={t.icon} />
            <span className="font-bold leading-snug group-hover:text-primary">{t.title}</span>
            <span className="text-sm leading-snug text-muted">{t.hint}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
