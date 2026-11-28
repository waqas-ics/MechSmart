import { Phone } from "lucide-react";
import { contact, process } from "@/data/site";

export default function Process() {
  return (
    <section className="bg-white" aria-labelledby="process-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-accent-text uppercase">
            {process.subheading}
          </p>
          <h2
            id="process-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy text-balance sm:text-4xl"
          >
            {process.heading}
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {process.steps.map((step, index) => (
            <li key={step} className="relative">
              <span
                className="font-heading text-4xl font-bold text-orange/30"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-sm leading-relaxed font-medium text-navy">
                {step}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-12 text-sm text-navy/70">
          {process.supportText}{" "}
          <a
            href={contact.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
          >
            <Phone className="size-4" aria-hidden="true" />
            {contact.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
