import { trustedPartner } from "@/data/site";

export default function TrustedPartner() {
  return (
    <section className="bg-white" aria-labelledby="trusted-partner-heading">
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:py-24">
        <p className="font-heading text-sm font-semibold tracking-[0.2em] text-accent-text uppercase">
          {trustedPartner.subheading}
        </p>
        <h2
          id="trusted-partner-heading"
          className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy text-balance sm:text-4xl"
        >
          {trustedPartner.heading}
        </h2>
        <p className="mt-6 text-base leading-relaxed text-navy/75 sm:text-lg">
          {trustedPartner.content}
        </p>
      </div>
    </section>
  );
}
