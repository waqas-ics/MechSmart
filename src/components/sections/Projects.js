import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <section className="bg-navy text-white" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-orange uppercase">
            {projects.subheading}
          </p>
          <h2
            id="projects-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            {projects.heading}
          </h2>
          <p className="mt-4 text-base text-white/70">{projects.intro}</p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.items.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col rounded-sm border border-white/10 bg-white/5 p-6 transition-colors hover:border-orange/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
              >
                <p className="font-heading text-xs font-semibold tracking-wider text-orange uppercase">
                  {project.scope}
                </p>
                <h3 className="mt-2 font-heading text-lg leading-snug font-semibold">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-white/80">
                  {project.client}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">
                  {project.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-orange">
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
