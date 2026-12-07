import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { industries, services } from "@/data/site";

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
          {industries.items.map((industry, index) => {
            const matchedServices = services.filter((s) =>
              industry.relatedServiceSlugs?.includes(s.slug),
            );
            return (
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
                <div>
                  <p className="text-base leading-relaxed text-charcoal/75">
                    {industry.text}
                  </p>
                  {matchedServices.length ? (
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
                      {matchedServices.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          className="inline-flex items-center gap-1 font-heading text-gold-text transition-colors hover:text-charcoal-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                          {svc.title}
                          <ArrowRight className="size-3" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={140} className="mt-12 flex flex-wrap items-center gap-4">
          <Button href="/contact" size="lg">
            Discuss Your Plant Project
          </Button>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-heading text-sm font-semibold text-charcoal-deep transition-colors duration-200 hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Explore Engineering Services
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
