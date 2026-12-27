import help from "../../../content/help_contacts.json";
import { toBnDigits } from "@dhara/core";

export function Hotlines({ only }: { only?: string[] }) {
  return (
    <ul className="grid gap-2">
      {help.hotlines.filter((h) => !only || only.includes(h.phone)).map((h) => (
        <li key={h.phone}>
          <a href={`tel:${h.phone}`} className="flex min-h-16 items-center gap-4 rounded-[10px] bg-surface px-4 py-2 transition-transform active:scale-[.98]">
            <span className="min-w-20 text-2xl font-bold text-danger">{toBnDigits(h.phone)}</span>
            <span className="leading-snug">
              <span className="block font-semibold">{h.name}</span>
              <span className="block text-sm text-muted">{h.for}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
