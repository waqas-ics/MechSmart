import Reveal from "@/components/motion/Reveal";
import { Plus } from "lucide-react";

export default function Faq({ data }) {
  return (
    <section className="border-t border-neutral bg-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-charcoal-deep sm:text-3xl">
            {data.heading}
          </h2>
        </Reveal>
        <div className="mt-8 divide-y divide-neutral border-y border-neutral">
          {data.items.map((item, index) => (
            <Reveal key={item.question} delay={index * 50}>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-charcoal-deep transition-colors hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:text-lg [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Plus
                    className="size-5 shrink-0 text-gold-text transition-transform duration-200 ease-out group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-charcoal/75">
                  {item.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
