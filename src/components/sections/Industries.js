import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/site";

export default function Industries() {
  return (
    <section className="bg-surface" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-accent-text uppercase">
            {industries.subheading}
          </p>
          <h2
            id="industries-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy text-balance sm:text-4xl"
          >
            {industries.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy/75">
            {industries.intro}
          </p>
        </div>

        <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {industries.items.map((industry) => (
            <li key={industry.name} className="border-t-2 border-orange/60 pt-4">
              <h3 className="font-heading text-base font-semibold text-navy">
                {industry.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/70">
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
