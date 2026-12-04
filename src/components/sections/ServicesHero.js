import Image from "next/image";
import Button from "@/components/ui/Button";

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-charcoal-deep text-white">
      <Image
        src="/images/company/services-hero.jpg"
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

      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          <p
            className="ms-hero-animate font-heading text-sm font-semibold tracking-[0.2em] text-gold uppercase"
            style={{ "--ms-delay": "0ms" }}
          >
            What We Do
          </p>
          <h1
            className="ms-hero-animate mt-4 font-heading text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl"
            style={{ "--ms-delay": "70ms" }}
          >
            Complete Industrial Engineering Services
          </h1>
          <p
            className="ms-hero-animate mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
            style={{ "--ms-delay": "150ms" }}
          >
            From turnkey EPC plants to fabrication, HVAC, automation, and parts
            supply — every discipline your process plant needs, delivered under
            one roof.
          </p>
          <div className="ms-hero-animate mt-8" style={{ "--ms-delay": "220ms" }}>
            <Button href="/contact" size="lg">
              Discuss Your Project
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
