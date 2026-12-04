import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { about } from "@/data/site";

export default function AboutPrinciples() {
  return (
    <section className="bg-white" aria-label="Mission, vision and values">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal className="ms-card-light rounded-sm border border-neutral bg-surface p-8 hover:border-gold">
            <h2 className="font-heading text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">
              {about.mission.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/85">
              {about.mission.text}
            </p>
          </Reveal>
          <Reveal delay={90} className="ms-card-light rounded-sm border border-neutral bg-surface p-8 hover:border-gold">
            <h2 className="font-heading text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">
              {about.vision.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/85">
              {about.vision.text}
            </p>
          </Reveal>
        </div>

        <div className="mt-16">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-charcoal-deep sm:text-3xl">
              {about.valuesHeading}
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value, index) => (
              <Reveal
                as="li"
                key={value.title}
                delay={index * 70}
                className="border-t border-neutral pt-4 transition-colors duration-200 hover:border-gold"
              >
                <h3 className="font-heading text-base font-semibold text-charcoal-deep">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                  {value.text}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={140} className="mt-14">
          <Button href={about.cta.href} size="lg">
            {about.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
