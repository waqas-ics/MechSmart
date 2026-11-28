import { newsletter } from "@/data/site";

export default function Newsletter() {
  return (
    <section className="bg-white" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-20">
        <h2
          id="newsletter-heading"
          className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl"
        >
          {newsletter.heading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-navy/75">
          {newsletter.content}
        </p>
      </div>
    </section>
  );
}
