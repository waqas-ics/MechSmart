import Link from "next/link";
import { ArrowRight, Building2, Check } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { projects, services } from "@/data/site";
import Button from "@/components/ui/Button";

export default function ProjectDetail({ project }) {
  const related = projects.items
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);
  const appliedServices = services.filter((s) =>
    project.relatedServiceSlugs?.includes(s.slug),
  );
  const contactParams = new URLSearchParams({
    project: project.title,
    ...(project.industry ? { industry: project.industry } : {}),
    ...(appliedServices[0] ? { service: appliedServices[0].title } : {}),
  }).toString();

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
          <Reveal>
            <p className="font-heading text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">
              {project.scope}
            </p>
            <p className="mt-6 flex items-center gap-2 text-base font-medium text-charcoal-deep">
              <Building2 className="size-5 text-gold-text" aria-hidden="true" />
              {project.client}
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/80 sm:text-lg">
              {project.summary}
            </p>
            {appliedServices.length ? (
              <div className="mt-6">
                <p className="font-heading text-xs font-semibold tracking-wider text-charcoal/60 uppercase">
                  Engineering Disciplines Involved
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {appliedServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="rounded-sm border border-neutral bg-surface px-3 py-1.5 font-heading text-xs font-semibold text-charcoal-deep transition-colors hover:border-gold hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
            {project.scopeItems?.length ? (
              <div className="mt-8">
                <h2 className="font-heading text-sm font-semibold tracking-wider text-charcoal/60 uppercase">
                  Scope of Delivery
                </h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.scopeItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal/80"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-gold-text"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={`/contact?${contactParams}`} size="lg">
                Discuss a Similar Project
              </Button>
              <Button href="/projects" variant="secondary" size="lg">
                All Projects
              </Button>
            </div>
          </Reveal>

          <Reveal
            as="aside"
            delay={90}
            className="h-fit rounded-sm border border-neutral bg-surface p-6 sm:p-8"
            aria-label="Project information"
          >
            <h2 className="font-heading text-sm font-semibold tracking-wider text-gold-text uppercase">
              Project Information
            </h2>
            <dl className="mt-5 space-y-5">
              <div>
                <dt className="font-heading text-xs font-semibold tracking-wider text-charcoal/55 uppercase">
                  Project
                </dt>
                <dd className="mt-1 text-sm font-medium text-charcoal-deep">
                  {project.title}
                </dd>
              </div>
              <div>
                <dt className="font-heading text-xs font-semibold tracking-wider text-charcoal/55 uppercase">
                  Client
                </dt>
                <dd className="mt-1 text-sm font-medium text-charcoal-deep">
                  {project.client}
                </dd>
              </div>
              {project.industry ? (
                <div>
                  <dt className="font-heading text-xs font-semibold tracking-wider text-charcoal/55 uppercase">
                    Sector
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-charcoal-deep">
                    <Link
                      href="/industries"
                      className="underline decoration-neutral underline-offset-4 transition-colors hover:text-gold-text hover:decoration-gold"
                    >
                      {project.industry}
                    </Link>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="font-heading text-xs font-semibold tracking-wider text-charcoal/55 uppercase">
                  Scope of Work
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-charcoal/80">
                  {project.scope}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-neutral bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-xl font-bold tracking-tight text-charcoal-deep">
              Related Projects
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
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((item, index) => (
              <Reveal as="li" key={item.slug} delay={index * 75}>
                <Link
                  href={`/projects/${item.slug}`}
                  className="ms-card-light group flex h-full flex-col rounded-sm border border-neutral bg-white p-5 hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <p className="font-heading text-xs font-semibold tracking-wider text-gold-text uppercase">
                    {item.scope}
                  </p>
                  <span className="mt-2 font-heading text-sm leading-snug font-semibold text-charcoal-deep">
                    {item.title}
                  </span>
                  <span className="mt-1 text-xs text-charcoal/65">{item.client}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-gold-text">
                    View project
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
    </>
  );
}
