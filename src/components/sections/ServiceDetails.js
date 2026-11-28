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
                <div className={even ? "" : "lg:order-2"}>
                  <span className="inline-flex size-12 items-center justify-center rounded-sm bg-navy text-orange">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                    {service.title}
                  </h2>
                  {service.tagline ? (
                    <p className="mt-2 font-heading text-base font-semibold text-accent-text">
                      {service.tagline}
                    </p>
                  ) : null}
                  <p className="mt-4 text-base leading-relaxed text-navy/75">
                    {service.detail}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-navy transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
                  >
                    Full service details
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className={even ? "" : "lg:order-1"}>
                  <ScopeCard
                    heading={service.scopeHeading}
                    items={service.scope}
                    note={service.note}
                  />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="#service-index-heading"
            className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-navy transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to overview
          </Link>
        </div>
      </div>
    </section>
  );
}
