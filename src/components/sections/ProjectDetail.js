import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { projects } from "@/data/site";
import Button from "@/components/ui/Button";

export default function ProjectDetail({ project }) {
  const related = projects.items
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <p className="font-heading text-sm font-semibold tracking-[0.2em] text-accent-text uppercase">
              {project.scope}
            </p>
            <p className="mt-6 flex items-center gap-2 text-base font-medium text-navy">
              <Building2 className="size-5 text-orange" aria-hidden="true" />
              {project.client}
            </p>
            <p className="mt-4 text-base leading-relaxed text-navy/75 sm:text-lg">
              {project.summary}
            </p>
            <div className="mt-8">
              <Button href="/contact" size="lg">
                Discuss a Similar Project
              </Button>
            </div>
          </div>

          <aside
            className="h-fit rounded-sm border border-navy/10 bg-surface p-6 sm:p-8"
            aria-label="Project information"
          >
            <h2 className="font-heading text-sm font-semibold tracking-wider text-accent-text uppercase">
              Project Information
            </h2>
            <dl className="mt-5 space-y-5">
              <div>
                <dt className="font-heading text-xs font-semibold tracking-wider text-navy/50 uppercase">
                  Project
                </dt>
                <dd className="mt-1 text-sm font-medium text-navy">
                  {project.title}
                </dd>
              </div>
              <div>
                <dt className="font-heading text-xs font-semibold tracking-wider text-navy/50 uppercase">
                  Client
                </dt>
                <dd className="mt-1 text-sm font-medium text-navy">
                  {project.client}
                </dd>
              </div>
              <div>
                <dt className="font-heading text-xs font-semibold tracking-wider text-navy/50 uppercase">
                  Scope of Work
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-navy/75">
                  {project.scope}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="border-t border-navy/10 bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-heading text-xl font-bold tracking-tight text-navy">
            Related Projects
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/projects/${item.slug}`}
                  className="group flex h-full flex-col rounded-sm border border-navy/10 bg-white p-5 transition-colors hover:border-orange/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                >
                  <p className="font-heading text-xs font-semibold tracking-wider text-accent-text uppercase">
                    {item.scope}
                  </p>
                  <span className="mt-2 font-heading text-sm leading-snug font-semibold text-navy">
                    {item.title}
                  </span>
                  <span className="mt-1 text-xs text-navy/60">{item.client}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-accent-text">
                    View project
                    <ArrowRight
                      className="size-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
