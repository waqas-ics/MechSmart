import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  company,
  contact,
  copyright,
  footerLinks,
  footerServices,
} from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="max-w-sm">
          <p className="font-heading text-lg font-semibold tracking-tight">
            {company.legalName}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            {company.footerAbout}
          </p>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold tracking-wider text-orange uppercase">
            Quick Links
          </h2>
          <ul className="mt-4 space-y-2">
            {footerLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold tracking-wider text-orange uppercase">
            Services
          </h2>
          <ul className="mt-4 space-y-2">
            {footerServices.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold tracking-wider text-orange uppercase">
            Contact
          </h2>
          <ul className="mt-4 divide-y divide-white/10 text-sm text-white/75">
            <li className="flex gap-3 py-3 first:pt-0">
              <MapPin className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden="true" />
              <div>
                <p className="font-heading font-medium text-white">
                  {contact.headOffice.label}
                </p>
                <p className="mt-1 leading-relaxed">{contact.headOffice.address}</p>
              </div>
            </li>
            <li className="flex gap-3 py-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden="true" />
              <div>
                <p className="font-heading font-medium text-white">
                  {contact.fabricationFacility.label}
                </p>
                <p className="mt-1 leading-relaxed">
                  {contact.fabricationFacility.address}
                </p>
              </div>
            </li>
            <li className="flex gap-3 py-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden="true" />
              <div>
                <a
                  href={contact.phoneHref}
                  className="hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
                >
                  {contact.phone}
                </a>
                <p className="mt-1 text-white/55">Phone / WhatsApp</p>
              </div>
            </li>
            <li className="flex gap-3 py-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden="true" />
              <div className="space-y-1">
                {contact.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="block hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </li>
            <li className="py-3 text-white/55">
              <span className="font-heading font-medium text-white">Business Hours</span>
              <p className="mt-1">{contact.hours}</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-white/55 sm:px-6 sm:text-left lg:px-8">
          {copyright}
        </p>
      </div>
    </footer>
  );
}
