import Image from "next/image";
import Button from "@/components/ui/Button";

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Image
        src="/images/company/services-hero.jpg"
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

      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-orange uppercase">
            What We Do
          </p>
          <h1 className="mt-4 font-heading text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl">
            Complete Industrial Engineering Services
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            From turnkey EPC plants to fabrication, HVAC, automation, and parts
            supply — every discipline your process plant needs, delivered under
            one roof.
          </p>
          <div className="mt-8">
            <Button href="/contact" size="lg">
              Discuss Your Project
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
