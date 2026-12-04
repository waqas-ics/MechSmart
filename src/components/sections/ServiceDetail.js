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
import ScopeCard from "@/components/sections/ScopeCard";
import Button from "@/components/ui/Button";

const icons = {
  Factory,
  PenTool,
  Hammer,
  Wind,
  Zap,
  Package,
};

export default function ServiceDetail({ service }) {
  const Icon = icons[service.icon] ?? Factory;
  const related = services.filter((s) => s.id !== service.id);

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
          <Reveal>
            <span className="inline-flex size-12 items-center justify-center rounded-sm bg-charcoal text-gold">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            {service.tagline ? (
              <p className="mt-6 font-heading text-lg font-semibold text-gold-text">
                {service.tagline}
              </p>
            ) : null}
            <p className="mt-4 text-base leading-relaxed text-charcoal/80 sm:text-lg">
              {service.detail}
            </p>
            {service.note ? (
              <p className="mt-6 border-l-2 border-gold pl-5 text-sm leading-relaxed text-charcoal/70">
                {service.note}
              </p>
            ) : null}
            <div className="mt-8">
              <Button
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                size="lg"
              >
                Discuss This Service
              </Button>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <ScopeCard
              heading={service.scopeHeading}
              items={service.scope}
            />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-neutral bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-xl font-bold tracking-tight text-charcoal-deep">
              Explore Other Services
            </h2>
          </Reveal>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => {
              const RelatedIcon = icons[item.icon] ?? Factory;
              return (
                <Reveal as="li" key={item.id} delay={(index % 3) * 60}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="ms-card-light group flex items-center gap-3 rounded-sm border border-neutral bg-white px-4 py-3.5 hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <RelatedIcon
                      className="size-5 shrink-0 text-gold-text transition-transform duration-200 ease-out group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="flex-1 font-heading text-sm font-semibold text-charcoal-deep">
                      {item.title}
                    </span>
                    <ArrowRight
                      className="size-4 shrink-0 text-charcoal/40 transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-gold-text"
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
