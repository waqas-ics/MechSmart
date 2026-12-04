import Image from "next/image";
import Button from "@/components/ui/Button";
import { hero } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-charcoal-deep text-white">
      <Image
        src="/images/company/hero-industrial.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="ms-hero-image object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-charcoal-deep via-charcoal/90 to-charcoal/60"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-transparent to-charcoal-deep/45"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-4 py-24 sm:px-6 sm:py-32 lg:min-h-[38rem] lg:px-8">
        <div className="max-w-3xl">
          <p
            className="ms-hero-animate font-heading text-sm font-semibold tracking-[0.2em] text-gold uppercase"
            style={{ "--ms-delay": "0ms" }}
          >
            EPC &amp; Turnkey Engineering
          </p>
          <h1
            className="ms-hero-animate mt-4 font-heading text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            style={{ "--ms-delay": "70ms" }}
          >
            {hero.heading}
          </h1>
          <p
            className="ms-hero-animate mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
            style={{ "--ms-delay": "150ms" }}
          >
            {hero.supporting}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="ms-hero-animate" style={{ "--ms-delay": "220ms" }}>
              <Button href={hero.primaryCta.href} size="lg" className="w-full sm:w-auto">
                {hero.primaryCta.label}
              </Button>
            </div>
            <div className="ms-hero-animate" style={{ "--ms-delay": "290ms" }}>
              <Button href={hero.secondaryCta.href} variant="outline" size="lg" className="w-full sm:w-auto">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {hero.highlights.map((item, index) => (
            <li
              key={item}
              className="ms-hero-animate border-t-2 border-t-gold/80 bg-charcoal-deep/85 px-5 py-4 font-heading text-sm font-medium tracking-wide text-white/90 backdrop-blur-sm"
              style={{ "--ms-delay": `${340 + index * 60}ms` }}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
