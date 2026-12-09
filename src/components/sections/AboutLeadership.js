import Reveal from "@/components/motion/Reveal";
import { Award, CheckCircle2 } from "lucide-react";
import { about } from "@/data/site";

export default function AboutLeadership() {
  return (
    <>
      <section className="bg-charcoal-deep" aria-label="Company at a glance">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {about.stats.map((stat, index) => (
              <Reveal
                as="div"
                key={stat.label}
                delay={index * 70}
                className="text-center lg:text-left"
              >
                <dt className="order-2 mt-2 font-heading text-xs font-semibold tracking-wider text-white/60 uppercase">
                  {stat.label}
                </dt>
                <dd className="font-heading text-4xl font-bold text-gold sm:text-5xl">
                  {stat.value}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section
        className="bg-white"
        aria-labelledby="about-leadership-heading"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <p className="font-heading text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">
              Leadership
            </p>
            <h2
              id="about-leadership-heading"
              className="mt-3 max-w-3xl font-heading text-3xl font-bold tracking-tight text-charcoal-deep text-balance sm:text-4xl"
            >
              {about.leadershipHeading}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <Reveal className="ms-card-light h-fit rounded-sm border border-neutral bg-surface p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-sm bg-charcoal-deep text-gold">
                  <Award className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-charcoal-deep">
                    {about.founder.name}
                  </h3>
                  <p className="text-sm font-medium text-gold-text">
                    {about.founder.role}
                  </p>
                </div>
              </div>
              <p className="mt-4 font-heading text-sm font-semibold text-charcoal/70">
                {about.founder.credentials}
              </p>
              <p className="mt-5 text-base leading-relaxed text-charcoal/80">
                {about.founder.bio}
              </p>
            </Reveal>

            <Reveal delay={90}>
              <h3 className="font-heading text-sm font-semibold tracking-wider text-charcoal/60 uppercase">
                Areas of Expertise
              </h3>
              <ul className="mt-5 space-y-4">
                {about.founder.expertise.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-l-2 border-gold pl-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-5 shrink-0 text-gold-text"
                      aria-hidden="true"
                    />
                    <span className="text-base leading-relaxed text-charcoal/80">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm leading-relaxed text-charcoal/65">
                Every project is led by engineers who have personally
                commissioned the kind of plant you&apos;re building — that
                hands-on depth is what MechSmart is built on.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
