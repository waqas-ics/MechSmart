import { Phone } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { contact, process } from "@/data/site";

export default function Process() {
  return (
    <section className="bg-white" aria-labelledby="process-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal className="max-w-2xl">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">
            {process.subheading}
          </p>
          <h2
            id="process-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-charcoal-deep text-balance sm:text-4xl"
          >
            {process.heading}
          </h2>
        </Reveal>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {process.steps.map((step, index) => (
            <Reveal
              as="li"
              key={step}
              delay={index * 80}
              className="group relative border-t border-neutral pt-5 transition-colors duration-200 hover:border-gold"
            >
              <span
                className="font-heading text-4xl font-bold text-red/40 transition-colors duration-200 group-hover:text-red/75"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-sm leading-relaxed font-medium text-charcoal-deep">
                {step}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={200}>
          <p className="mt-12 text-sm text-charcoal/75">
            {process.supportText}{" "}
            <a
              href={contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-charcoal-deep transition-colors duration-200 hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <Phone className="size-4 text-gold-text" aria-hidden="true" />
              {contact.phone}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
