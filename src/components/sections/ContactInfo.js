import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { contact } from "@/data/site";

export default function ContactInfo() {
  return (
    <div aria-label="Contact information">
      <Reveal>
        <h2 className="font-heading text-2xl font-bold tracking-tight text-charcoal-deep">
          Get in Touch
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
          Reach our engineering team directly, or send your requirements using
          the form.
        </p>
      </Reveal>
      <dl className="mt-8 space-y-4">
        <Reveal delay={60} className="rounded-sm border border-neutral bg-surface p-5 transition-colors duration-200 hover:border-gold">
          <dt className="flex items-center gap-2 font-heading text-sm font-semibold tracking-wider text-gold-text uppercase">
            <MapPin className="size-4" aria-hidden="true" />
            {contact.headOffice.label}
          </dt>
          <dd className="mt-3 text-sm leading-relaxed text-charcoal/80">
            <address className="not-italic">{contact.headOffice.address}</address>
          </dd>
        </Reveal>
        <Reveal delay={120} className="rounded-sm border border-neutral bg-surface p-5 transition-colors duration-200 hover:border-gold">
          <dt className="flex items-center gap-2 font-heading text-sm font-semibold tracking-wider text-gold-text uppercase">
            <MapPin className="size-4" aria-hidden="true" />
            {contact.fabricationFacility.label}
          </dt>
          <dd className="mt-3 text-sm leading-relaxed text-charcoal/80">
            <address className="not-italic">
              {contact.fabricationFacility.address}
            </address>
          </dd>
        </Reveal>
        <Reveal delay={180} className="rounded-sm border border-neutral bg-surface p-5 transition-colors duration-200 hover:border-gold">
          <dt className="flex items-center gap-2 font-heading text-sm font-semibold tracking-wider text-gold-text uppercase">
            <Phone className="size-4" aria-hidden="true" />
            Phone / WhatsApp
          </dt>
          <dd className="mt-3">
            <a
              href={contact.phoneHref}
              className="text-sm font-medium text-charcoal-deep transition-colors duration-200 hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {contact.phone}
            </a>
          </dd>
        </Reveal>
        <Reveal delay={240} className="rounded-sm border border-neutral bg-surface p-5 transition-colors duration-200 hover:border-gold">
          <dt className="flex items-center gap-2 font-heading text-sm font-semibold tracking-wider text-gold-text uppercase">
            <Mail className="size-4" aria-hidden="true" />
            Email
          </dt>
          <dd className="mt-3 space-y-1">
            {contact.emails.map((email) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="block text-sm font-medium text-charcoal-deep transition-colors duration-200 hover:text-gold-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {email}
              </a>
            ))}
          </dd>
        </Reveal>
        <Reveal delay={300} className="rounded-sm border border-neutral bg-surface p-5 transition-colors duration-200 hover:border-gold">
          <dt className="flex items-center gap-2 font-heading text-sm font-semibold tracking-wider text-gold-text uppercase">
            <Clock className="size-4" aria-hidden="true" />
            Business Hours
          </dt>
          <dd className="mt-3 text-sm leading-relaxed text-charcoal/80">
            {contact.hours}
          </dd>
        </Reveal>
      </dl>
    </div>
  );
}
