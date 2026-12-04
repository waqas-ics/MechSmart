import { Award, Hammer, ShieldCheck, Timer } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { excellence } from "@/data/site";

const icons = {
  "Single-Point Responsibility": ShieldCheck,
  "Proven Process Expertise": Award,
  "In-House Fabrication": Hammer,
  "On-Time, On-Budget Delivery": Timer,
};

export default function Excellence() {
  return (
    <section className="bg-charcoal text-white" aria-labelledby="excellence-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal className="max-w-2xl">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-gold uppercase">
            {excellence.subheading}
          </p>
          <h2
            id="excellence-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            {excellence.heading}
          </h2>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {excellence.items.map((item, index) => {
            const Icon = icons[item.title] ?? ShieldCheck;
            return (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 75}
                className="ms-card-dark group rounded-sm border border-white/10 bg-white/[0.04] p-6 hover:border-gold/55 hover:bg-white/[0.08]"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-sm bg-gold/15 text-gold transition-transform duration-200 ease-out group-hover:scale-105 group-hover:bg-gold/25">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {item.text}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
