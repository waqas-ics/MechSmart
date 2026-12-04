import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import { about } from "@/data/site";

export default function AboutExperience() {
  return (
    <section className="bg-surface" aria-labelledby="about-experience-heading">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="relative order-2 lg:order-1">
          <Reveal variant="image" className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/company/about-blueprints.jpg"
              alt="Engineering blueprints and technical drawings"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="font-heading text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">
              Track Record
            </p>
            <h2
              id="about-experience-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-charcoal-deep text-balance sm:text-4xl"
            >
              {about.experienceHeading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/80">
              {about.experienceIntro}
            </p>
          </Reveal>
          <ul className="mt-8 space-y-6">
            {about.experience.map((item, index) => (
              <Reveal
                as="li"
                key={item.area}
                delay={index * 75}
                className="border-l-2 border-gold pl-5"
              >
                <h3 className="font-heading text-base font-semibold text-charcoal-deep">
                  {item.area}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
