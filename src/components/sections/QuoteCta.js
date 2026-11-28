import Button from "@/components/ui/Button";
import { quoteCta } from "@/data/site";

export default function QuoteCta() {
  return (
    <section className="bg-orange" aria-labelledby="quote-cta-heading">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 sm:py-20 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-2xl">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-navy/70 uppercase">
            {quoteCta.subheading}
          </p>
          <h2
            id="quote-cta-heading"
            className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy text-balance sm:text-4xl"
          >
            {quoteCta.heading}
          </h2>
        </div>
        <Button href={quoteCta.cta.href} variant="dark" size="lg" className="shrink-0">
          {quoteCta.cta.label}
        </Button>
      </div>
    </section>
  );
}
