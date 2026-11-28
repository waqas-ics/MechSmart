import Image from "next/image";
import { about } from "@/data/site";

export default function AboutIntro() {
  return (
    <section className="bg-white" aria-labelledby="about-story-heading">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <h2
            id="about-story-heading"
            className="sr-only"
          >
            Who we are
          </h2>
          <div className="space-y-5">
            {about.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-navy/75">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="relative">
          <div
            className="absolute -top-4 -right-4 h-full w-full rounded-sm border-2 border-orange"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/company/industrial-pipes.jpg"
              alt="Industrial process piping and plant equipment"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
