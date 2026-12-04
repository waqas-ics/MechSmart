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
import Reveal from "@/components/motion/Reveal";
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
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">
              What We Do
            </p>
            <h2
              id="services-overview-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-charcoal-deep text-balance sm:text-4xl"
            >
              Complete Industrial Engineering Services
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-heading text-sm font-semibold text-charcoal-deep transition-colors duration-200 hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            View all services
            <ArrowRight
              className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon] ?? Factory;
            return (
              <Reveal as="li" key={service.id} delay={(index % 3) * 75}>
                <Link
                  href={`/services/${service.slug}`}
                  className="ms-card-light group flex h-full flex-col rounded-sm border border-neutral bg-white p-6 hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-sm bg-charcoal text-gold transition-transform duration-200 ease-out group-hover:scale-105">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-charcoal-deep">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/75">
                    {service.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-gold-text">
                    Learn more
                    <ArrowRight
                      className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
