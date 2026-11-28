import Link from "next/link";
import {
  ArrowRight,
  Factory,
  Hammer,
  Package,
  PenTool,
  Wind,
  Zap,
} from "lucide-react";
import { services } from "@/data/site";

const icons = {
  Factory,
  PenTool,
  Hammer,
  Wind,
  Zap,
  Package,
};

export default function ServicesOverview() {
  return (
    <section className="bg-surface" aria-labelledby="services-overview-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-semibold tracking-[0.2em] text-accent-text uppercase">
              What We Do
            </p>
            <h2
              id="services-overview-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy text-balance sm:text-4xl"
            >
              Complete Industrial Engineering Services
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-navy transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
          >
            View all services
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.icon] ?? Factory;
            return (
              <li key={service.id}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-sm border border-navy/10 bg-white p-6 transition-colors hover:border-orange/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-sm bg-navy text-orange">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/70">
                    {service.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-accent-text">
                    Learn more
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
