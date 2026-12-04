import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import { about } from "@/data/site";

export default function AboutIntro() {
  return (
    <section className="overflow-x-clip bg-white" aria-labelledby="about-story-heading">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
        <Reveal>
          <h2
            id="about-story-heading"
            className="sr-only"
          >
            Who we are
          </h2>
          <div className="space-y-5">
            {about.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-charcoal/80">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <div className="relative">
          <Reveal
            variant="frame"
            className="absolute -top-4 -right-4 h-full w-full rounded-sm border-2 border-gold"
            aria-hidden="true"
          />
          <Reveal variant="image" className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/company/industrial-pipes.jpg"
              alt="Industrial process piping and plant equipment"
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
