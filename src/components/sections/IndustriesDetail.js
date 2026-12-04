import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { industries } from "@/data/site";

export default function IndustriesDetail() {
  return (
    <section className="bg-white" aria-label="Industries served">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <p className="max-w-3xl text-base leading-relaxed text-charcoal/80">
            {industries.intro}
          </p>
        </Reveal>

        <ul className="mt-12 divide-y divide-neutral border-y border-neutral">
          {industries.items.map((industry, index) => (
            <Reveal
              as="li"
              key={industry.name}
              delay={index * 65}
              className="group grid gap-3 py-8 transition-colors duration-200 hover:bg-surface/60 sm:grid-cols-[3rem_1fr] lg:grid-cols-[4rem_16rem_1fr] lg:gap-8"
            >
              <span
                className="font-heading text-2xl font-bold text-red/45 transition-colors duration-200 group-hover:text-red"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="font-heading text-xl font-bold tracking-tight text-charcoal-deep">
                {industry.name}
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75">
                {industry.text}
              </p>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={140} className="mt-12">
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
