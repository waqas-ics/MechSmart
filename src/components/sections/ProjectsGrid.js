import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/site";

export default function ProjectsGrid() {
  return (
    <section className="bg-surface" aria-labelledby="projects-grid-heading">
      <h2 id="projects-grid-heading" className="sr-only">
        Project case studies
      </h2>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="max-w-3xl text-base leading-relaxed text-navy/75">
          {projects.intro}
        </p>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.items.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col rounded-sm border border-navy/10 bg-white p-6 transition-colors hover:border-orange/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
              >
                <p className="font-heading text-xs font-semibold tracking-wider text-accent-text uppercase">
                  {project.scope}
                </p>
                <h3 className="mt-2 font-heading text-lg leading-snug font-semibold text-navy">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-navy/80">
                  {project.client}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/65">
                  {project.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-accent-text">
                  View case study
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
