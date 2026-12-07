import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <section className="bg-charcoal text-white" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-semibold tracking-[0.2em] text-gold uppercase">
              {projects.subheading}
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              {projects.heading}
            </h2>
            <p className="mt-4 text-base text-white/75">{projects.intro}</p>
          </div>
          <Link
            href={projects.cta.href}
            className="group inline-flex items-center gap-2 font-heading text-sm font-semibold text-gold transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {projects.cta.label}
            <ArrowRight
              className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.items.map((project, index) => (
            <Reveal as="li" key={project.slug} delay={(index % 3) * 75}>
              <Link
                href={`/projects/${project.slug}`}
                className="ms-card-dark group flex h-full flex-col rounded-sm border border-white/10 bg-white/[0.04] p-6 hover:border-gold/55 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <p className="font-heading text-xs font-semibold tracking-wider text-gold uppercase">
                  {project.scope}
                </p>
                <h3 className="mt-2 font-heading text-lg leading-snug font-semibold">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-white/80">
                  {project.client}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">
                  {project.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-gold">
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
