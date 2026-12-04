import Image from "next/image";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { whoWeAre } from "@/data/site";

export default function WhoWeAre() {
  return (
    <section className="overflow-x-clip bg-surface" aria-labelledby="who-we-are-heading">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-28">
        <div>
          <Reveal>
            <p className="font-heading text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">
              {whoWeAre.subheading}
            </p>
            <h2
              id="who-we-are-heading"
              className="mt-3 font-heading text-3xl leading-tight font-bold tracking-tight text-charcoal-deep text-balance sm:text-4xl"
            >
              {whoWeAre.heading}
            </h2>
          </Reveal>
          <Reveal delay={90} className="mt-6 space-y-5">
            {whoWeAre.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-charcoal/80">
                {paragraph}
              </p>
            ))}
          </Reveal>
          <Reveal delay={160} className="mt-8">
            <Button href={whoWeAre.cta.href} variant="secondary" size="lg">
              {whoWeAre.cta.label}
            </Button>
          </Reveal>
        </div>

        <div className="relative">
          <Reveal
            variant="frame"
            className="absolute -top-4 -left-4 h-full w-full rounded-sm border-2 border-gold"
            aria-hidden="true"
          />
          <Reveal variant="image" className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/company/who-we-are-factory.jpg"
              alt="Industrial facility interior with processing equipment"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
