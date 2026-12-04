import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { projects } from "@/data/site";

export default function ProjectsGrid() {
  return (
    <section className="bg-surface" aria-labelledby="projects-grid-heading">
      <h2 id="projects-grid-heading" className="sr-only">
        Project case studies
      </h2>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <p className="max-w-3xl text-base leading-relaxed text-charcoal/80">
            {projects.intro}
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.items.map((project, index) => (
            <Reveal as="li" key={project.slug} delay={(index % 3) * 75}>
              <Link
                href={`/projects/${project.slug}`}
                className="ms-card-light group flex h-full flex-col rounded-sm border border-neutral bg-white p-6 hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <p className="font-heading text-xs font-semibold tracking-wider text-gold-text uppercase">
                  {project.scope}
                </p>
                <h3 className="mt-2 font-heading text-lg leading-snug font-semibold text-charcoal-deep">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-charcoal/80">
                  {project.client}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/70">
                  {project.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-gold-text">
                  View case study
                  <ArrowRight
                    className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
