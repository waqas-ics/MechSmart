import Image from "next/image";
import Breadcrumbs from "@/components/sections/Breadcrumbs";

/**
 * Shared inner-page hero. Pass `image` (path under /public) for a photo
 * backdrop, or omit it for a solid navy band. `breadcrumbs` is an array
 * of { label, href? } rendered above the title.
 */
export default function PageHero({ eyebrow, title, intro, image, breadcrumbs }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {image ? (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/60"
            aria-hidden="true"
          />
        </>
      ) : null}

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-3xl">
          {breadcrumbs ? (
            <div className="mb-6">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          ) : null}
          {eyebrow ? (
            <p className="font-heading text-sm font-semibold tracking-[0.2em] text-orange uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-4 font-heading text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl">
            {title}
          </h1>
          {intro ? (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {intro}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
