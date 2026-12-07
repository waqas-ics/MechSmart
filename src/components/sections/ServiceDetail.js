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
import { projects, services } from "@/data/site";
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
  const relatedProjects = projects.items.filter((p) =>
    service.relatedProjectSlugs?.includes(p.slug),
  );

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
            {service.relatedIndustries?.length ? (
              <div className="mt-6">
                <p className="font-heading text-xs font-semibold tracking-wider text-charcoal/60 uppercase">
                  Key Industries Served
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {service.relatedIndustries.map((sector) => (
                    <Link
                      key={sector}
                      href="/industries"
                      className="rounded-sm border border-neutral bg-surface px-3 py-1 font-heading text-xs font-semibold text-charcoal-deep transition-colors hover:border-gold hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      {sector}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                size="lg"
              >
                Request a Quote for This Service
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                All Services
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

      {relatedProjects.length ? (
        <section className="border-t border-neutral bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-heading text-xl font-bold tracking-tight text-charcoal-deep">
                Related Delivered Projects
              </h2>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-charcoal-deep transition-colors hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                View all projects
                <ArrowRight
                  className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project, index) => (
                <Reveal as="li" key={project.slug} delay={index * 70}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="ms-card-light group flex h-full flex-col rounded-sm border border-neutral bg-surface p-5 hover:border-gold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <p className="font-heading text-xs font-semibold tracking-wider text-gold-text uppercase">
                      {project.scope}
                    </p>
                    <span className="mt-2 font-heading text-base leading-snug font-semibold text-charcoal-deep">
                      {project.title}
                    </span>
                    <span className="mt-1 text-xs font-medium text-charcoal/70">
                      {project.client}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-gold-text">
                      View case study
                      <ArrowRight
                        className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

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
