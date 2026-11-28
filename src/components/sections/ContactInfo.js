import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/data/site";

export default function ContactInfo() {
  return (
    <div aria-label="Contact information">
      <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
        Get in Touch
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-navy/70">
        Reach our engineering team directly, or send your requirements using
        the form.
      </p>
      <dl className="mt-8 space-y-4">
        <div className="rounded-sm border border-navy/10 bg-surface p-5">
          <dt className="flex items-center gap-2 font-heading text-sm font-semibold tracking-wider text-accent-text uppercase">
            <MapPin className="size-4" aria-hidden="true" />
            {contact.headOffice.label}
          </dt>
          <dd className="mt-3 text-sm leading-relaxed text-navy/75">
            {contact.headOffice.address}
          </dd>
        </div>
        <div className="rounded-sm border border-navy/10 bg-surface p-5">
          <dt className="flex items-center gap-2 font-heading text-sm font-semibold tracking-wider text-accent-text uppercase">
            <MapPin className="size-4" aria-hidden="true" />
            {contact.fabricationFacility.label}
          </dt>
          <dd className="mt-3 text-sm leading-relaxed text-navy/75">
            {contact.fabricationFacility.address}
          </dd>
        </div>
        <div className="rounded-sm border border-navy/10 bg-surface p-5">
          <dt className="flex items-center gap-2 font-heading text-sm font-semibold tracking-wider text-accent-text uppercase">
            <Phone className="size-4" aria-hidden="true" />
            Phone / WhatsApp
          </dt>
          <dd className="mt-3">
            <a
              href={contact.phoneHref}
              className="text-sm font-medium text-navy hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
            >
              {contact.phone}
            </a>
          </dd>
        </div>
        <div className="rounded-sm border border-navy/10 bg-surface p-5">
          <dt className="flex items-center gap-2 font-heading text-sm font-semibold tracking-wider text-accent-text uppercase">
            <Mail className="size-4" aria-hidden="true" />
            Email
          </dt>
          <dd className="mt-3 space-y-1">
            {contact.emails.map((email) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="block text-sm font-medium text-navy hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
              >
                {email}
              </a>
            ))}
          </dd>
        </div>
        <div className="rounded-sm border border-navy/10 bg-surface p-5">
          <dt className="flex items-center gap-2 font-heading text-sm font-semibold tracking-wider text-accent-text uppercase">
            <Clock className="size-4" aria-hidden="true" />
            Business Hours
          </dt>
          <dd className="mt-3 text-sm leading-relaxed text-navy/75">
            {contact.hours}
          </dd>
        </div>
      </dl>
    </div>
  );
}
