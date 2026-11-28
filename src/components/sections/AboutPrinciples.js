import Button from "@/components/ui/Button";
import { about } from "@/data/site";

export default function AboutPrinciples() {
  return (
    <section className="bg-white" aria-label="Mission, vision and values">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-sm border border-navy/10 bg-surface p-8">
            <h2 className="font-heading text-sm font-semibold tracking-[0.2em] text-accent-text uppercase">
              {about.mission.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy/80">
              {about.mission.text}
            </p>
          </div>
          <div className="rounded-sm border border-navy/10 bg-surface p-8">
            <h2 className="font-heading text-sm font-semibold tracking-[0.2em] text-accent-text uppercase">
              {about.vision.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy/80">
              {about.vision.text}
            </p>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            {about.valuesHeading}
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value) => (
              <li key={value.title}>
                <h3 className="font-heading text-base font-semibold text-navy">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/70">
                  {value.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14">
          <Button href={about.cta.href} size="lg">
            {about.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
