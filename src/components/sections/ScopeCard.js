import { CircleCheck } from "lucide-react";

/** Documented scope/supply list card shared by service overview and detail pages. */
export default function ScopeCard({ heading, items, note }) {
  return (
    <div className="rounded-sm border border-neutral bg-white p-6 sm:p-8">
      <h3 className="font-heading text-sm font-semibold tracking-wider text-gold-text uppercase">
        {heading}
      </h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-charcoal/85">
            <CircleCheck
              className="mt-0.5 size-4 shrink-0 text-gold-text"
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
      {note ? (
        <p className="mt-5 border-t border-neutral pt-4 text-sm leading-relaxed text-charcoal/70">
          {note}
        </p>
      ) : null}
    </div>
  );
}
