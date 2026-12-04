import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { industries } from "@/data/site";

export default function Industries() {
  return (
    <section className="bg-surface" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal className="max-w-2xl">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">
            {industries.subheading}
          </p>
          <h2
            id="industries-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-charcoal-deep text-balance sm:text-4xl"
          >
            {industries.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-charcoal/80">
            {industries.intro}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {industries.items.map((industry, index) => (
            <Reveal
              as="li"
              key={industry.name}
              delay={(index % 3) * 70}
              className="border-t-2 border-gold/80 pt-4 transition-colors duration-200 hover:border-gold"
            >
              <h3 className="font-heading text-base font-semibold text-charcoal-deep">
                {industry.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                {industry.text}
              </p>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={160} className="mt-12">
          <Link
            href={industries.cta.href}
            className="group inline-flex items-center gap-2 font-heading text-sm font-semibold text-charcoal-deep transition-colors duration-200 hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {industries.cta.label}
            <ArrowRight
              className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
