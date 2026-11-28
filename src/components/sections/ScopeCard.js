import { CircleCheck } from "lucide-react";

/** Documented scope/supply list card shared by service overview and detail pages. */
export default function ScopeCard({ heading, items, note }) {
  return (
    <div className="rounded-sm border border-navy/10 bg-white p-6 sm:p-8">
      <h3 className="font-heading text-sm font-semibold tracking-wider text-accent-text uppercase">
        {heading}
      </h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-navy/80">
            <CircleCheck
              className="mt-0.5 size-4 shrink-0 text-orange"
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
      {note ? (
        <p className="mt-5 border-t border-navy/10 pt-4 text-sm leading-relaxed text-navy/65">
          {note}
        </p>
      ) : null}
    </div>
  );
}
