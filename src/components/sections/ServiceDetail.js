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
          <div>
            <span className="inline-flex size-12 items-center justify-center rounded-sm bg-navy text-orange">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            {service.tagline ? (
              <p className="mt-6 font-heading text-lg font-semibold text-accent-text">
                {service.tagline}
              </p>
            ) : null}
            <p className="mt-4 text-base leading-relaxed text-navy/75 sm:text-lg">
              {service.detail}
            </p>
            {service.note ? (
              <p className="mt-6 border-l-2 border-orange pl-5 text-sm leading-relaxed text-navy/65">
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
          </div>

          <ScopeCard
            heading={service.scopeHeading}
            items={service.scope}
          />
        </div>
      </section>

      <section className="border-t border-navy/10 bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-heading text-xl font-bold tracking-tight text-navy">
            Explore Other Services
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => {
              const RelatedIcon = icons[item.icon] ?? Factory;
              return (
                <li key={item.id}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="group flex items-center gap-3 rounded-sm border border-navy/10 bg-white px-4 py-3.5 transition-colors hover:border-orange/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                  >
                    <RelatedIcon
                      className="size-5 shrink-0 text-orange"
                      aria-hidden="true"
                    />
                    <span className="flex-1 font-heading text-sm font-semibold text-navy">
                      {item.title}
                    </span>
                    <ArrowRight
                      className="size-4 shrink-0 text-navy/40 transition-transform group-hover:translate-x-1 group-hover:text-accent-text"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
