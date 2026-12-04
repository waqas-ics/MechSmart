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

export default function ServiceIndex() {
  return (
    <section className="bg-white" aria-labelledby="service-index-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="service-index-heading" className="sr-only">
          Our services
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon] ?? Factory;
            return (
              <Reveal as="li" key={service.id} delay={(index % 3) * 75}>
                <Link
                  href={`/services/${service.slug}`}
                  className="ms-card-light group flex h-full flex-col rounded-sm border border-neutral bg-surface p-6 hover:border-gold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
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
                    View details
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
