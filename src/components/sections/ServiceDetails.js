import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Factory,
  Hammer,
  Package,
  PenTool,
  Wind,
  Zap,
} from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { services } from "@/data/site";
import ScopeCard from "@/components/sections/ScopeCard";

const icons = {
  Factory,
  PenTool,
  Hammer,
  Wind,
  Zap,
  Package,
};

export default function ServiceDetails() {
  return (
    <section className="bg-surface" aria-label="Service details">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="space-y-16">
          {services.map((service, index) => {
            const Icon = icons[service.icon] ?? Factory;
            const even = index % 2 === 0;
            return (
              <article
                key={service.id}
                id={service.id}
                className="grid scroll-mt-24 gap-8 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal className={even ? "" : "lg:order-2"}>
                  <span className="inline-flex size-12 items-center justify-center rounded-sm bg-charcoal text-gold">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-heading text-2xl font-bold tracking-tight text-charcoal-deep sm:text-3xl">
                    {service.title}
                  </h2>
                  {service.tagline ? (
                    <p className="mt-2 font-heading text-base font-semibold text-gold-text">
                      {service.tagline}
                    </p>
                  ) : null}
                  <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                    {service.detail}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-charcoal-deep transition-colors duration-200 hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    Full service details
                    <ArrowRight
                      className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>

                <Reveal delay={90} className={even ? "" : "lg:order-1"}>
                  <ScopeCard
                    heading={service.scopeHeading}
                    items={service.scope}
                    note={service.note}
                  />
                </Reveal>
              </article>
            );
          })}
        </div>

        <Reveal className="mt-16 flex justify-center">
          <Link
            href="#service-index-heading"
            className="group inline-flex items-center gap-2 font-heading text-sm font-semibold text-charcoal-deep transition-colors duration-200 hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <ArrowLeft
              className="size-4 transition-transform duration-200 ease-out group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Back to overview
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
