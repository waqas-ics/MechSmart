import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found on MechSmart Engineering.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="font-heading text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-charcoal-deep sm:text-4xl">
          This page could not be found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          The link may have moved or the URL may be typed incorrectly. Explore
          our engineering services, delivered projects, or contact our team
          directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" size="md">
            Back to Home
          </Button>
          <Button href="/services" variant="secondary" size="md">
            Explore Services
          </Button>
          <Button href="/contact" variant="secondary" size="md">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
