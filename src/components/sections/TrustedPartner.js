import Reveal from "@/components/motion/Reveal";
import { trustedPartner } from "@/data/site";

export default function TrustedPartner() {
  return (
    <section className="bg-white" aria-labelledby="trusted-partner-heading">
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:py-24">
        <Reveal>
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">
            {trustedPartner.subheading}
          </p>
          <h2
            id="trusted-partner-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-charcoal-deep text-balance sm:text-4xl"
          >
            {trustedPartner.heading}
          </h2>
          <div className="mx-auto mt-5 h-0.5 w-12 bg-red" aria-hidden="true" />
        </Reveal>
        <Reveal delay={90}>
          <p className="mt-6 text-base leading-relaxed text-charcoal/80 sm:text-lg">
            {trustedPartner.content}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
