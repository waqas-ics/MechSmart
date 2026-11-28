import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/site";

export default function IndustriesDetail() {
  return (
    <section className="bg-white" aria-label="Industries served">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="max-w-3xl text-base leading-relaxed text-navy/75">
          {industries.intro}
        </p>

        <ul className="mt-12 divide-y divide-navy/10 border-y border-navy/10">
          {industries.items.map((industry, index) => (
            <li
              key={industry.name}
              className="grid gap-3 py-8 sm:grid-cols-[3rem_1fr] lg:grid-cols-[4rem_16rem_1fr] lg:gap-8"
            >
              <span
                className="font-heading text-2xl font-bold text-orange/50"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="font-heading text-xl font-bold tracking-tight text-navy">
                {industry.name}
              </h2>
              <p className="text-base leading-relaxed text-navy/70">
                {industry.text}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <Link
            href={industries.cta.href}
            className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-navy transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
          >
            {industries.cta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
