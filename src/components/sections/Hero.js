import Image from "next/image";
import Button from "@/components/ui/Button";
import { hero } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Image
        src="/images/company/hero-industrial.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/60"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-4 py-24 sm:px-6 sm:py-32 lg:min-h-[38rem] lg:px-8">
        <div className="max-w-3xl">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-orange uppercase">
            EPC &amp; Turnkey Engineering
          </p>
          <h1 className="mt-4 font-heading text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {hero.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {hero.supporting}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="outline" size="lg">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {hero.highlights.map((item) => (
            <li
              key={item}
              className="bg-navy/80 px-5 py-4 font-heading text-sm font-medium tracking-wide text-white/90 backdrop-blur-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
