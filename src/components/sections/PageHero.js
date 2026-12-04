import Image from "next/image";
import Breadcrumbs from "@/components/sections/Breadcrumbs";

/**
 * Shared inner-page hero. Pass `image` (path under /public) for a photo
 * backdrop, or omit it for a solid charcoal band. `breadcrumbs` is an array
 * of { label, href? } rendered above the title.
 */
export default function PageHero({ eyebrow, title, intro, image, breadcrumbs }) {
  return (
    <section className="relative overflow-hidden bg-charcoal text-white">
      {image ? (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="ms-hero-image object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-charcoal-deep via-charcoal/90 to-charcoal/60"
            aria-hidden="true"
          />
        </>
      ) : null}

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-3xl">
          {breadcrumbs ? (
            <div className="ms-hero-fade mb-6" style={{ "--ms-delay": "0ms" }}>
              <Breadcrumbs items={breadcrumbs} />
            </div>
          ) : null}
          {eyebrow ? (
            <p
              className="ms-hero-animate font-heading text-sm font-semibold tracking-[0.2em] text-gold uppercase"
              style={{ "--ms-delay": "50ms" }}
            >
              {eyebrow}
            </p>
          ) : null}
          <h1
            className="ms-hero-animate mt-4 font-heading text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl"
            style={{ "--ms-delay": "100ms" }}
          >
            {title}
          </h1>
          {intro ? (
            <p
              className="ms-hero-animate mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
              style={{ "--ms-delay": "170ms" }}
            >
              {intro}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
