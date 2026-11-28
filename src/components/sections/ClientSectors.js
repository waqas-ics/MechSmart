import { clientSectors } from "@/data/site";

export default function ClientSectors() {
  return (
    <section className="bg-white" aria-labelledby="clients-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-accent-text uppercase">
            {clientSectors.subheading}
          </p>
          <h2
            id="clients-heading"
            className="mt-3 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl"
          >
            {clientSectors.heading}
          </h2>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {clientSectors.sectors.map((sector) => (
              <li
                key={sector}
                className="rounded-sm border border-navy/15 bg-surface px-5 py-2.5 font-heading text-sm font-semibold tracking-wide text-navy"
              >
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
