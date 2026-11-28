import { Award, Hammer, ShieldCheck, Timer } from "lucide-react";
import { excellence } from "@/data/site";

const icons = {
  "Single-Point Responsibility": ShieldCheck,
  "Proven Process Expertise": Award,
  "In-House Fabrication": Hammer,
  "On-Time, On-Budget Delivery": Timer,
};

export default function Excellence() {
  return (
    <section className="bg-navy text-white" aria-labelledby="excellence-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-orange uppercase">
            {excellence.subheading}
          </p>
          <h2
            id="excellence-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            {excellence.heading}
          </h2>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {excellence.items.map((item) => {
            const Icon = icons[item.title] ?? ShieldCheck;
            return (
              <li
                key={item.title}
                className="rounded-sm border border-white/10 bg-white/5 p-6"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-sm bg-orange/15 text-orange">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {item.text}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
