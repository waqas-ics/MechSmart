import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import {
  company,
  contact,
  copyright,
  footerLinks,
  footerServices,
} from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <Reveal className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="max-w-sm">
          <Link
            href="/"
            className="inline-block rounded-sm bg-white px-3 py-2 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            aria-label={company.legalName}
          >
            <Image
              src="/images/brand/mechsmart-logo.png"
              alt={company.legalName}
              width={915}
              height={697}
              sizes="64px"
              className="h-12 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            {company.footerAbout}
          </p>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold tracking-wider text-gold uppercase">
            Quick Links
          </h2>
          <ul className="mt-4 space-y-2">
            {footerLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-block text-sm text-white/75 transition-[color,transform] duration-200 hover:translate-x-0.5 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold tracking-wider text-gold uppercase">
            Services
          </h2>
          <ul className="mt-4 space-y-2">
            {footerServices.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-block text-sm text-white/75 transition-[color,transform] duration-200 hover:translate-x-0.5 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold tracking-wider text-gold uppercase">
            Contact
          </h2>
          <ul className="mt-4 divide-y divide-white/10 text-sm text-white/75">
            <li className="flex gap-3 py-3 first:pt-0">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="font-heading font-medium text-white">
                  {contact.headOffice.label}
                </p>
                <address className="mt-1 leading-relaxed not-italic">
                  {contact.headOffice.address}
                </address>
              </div>
            </li>
            <li className="flex gap-3 py-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="font-heading font-medium text-white">
                  {contact.fabricationFacility.label}
                </p>
                <address className="mt-1 leading-relaxed not-italic">
                  {contact.fabricationFacility.address}
                </address>
              </div>
            </li>
            <li className="flex gap-3 py-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <a
                  href={contact.phoneHref}
                  className="transition-colors duration-200 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {contact.phone}
                </a>
                <p className="mt-1 text-white/55">Phone / WhatsApp</p>
              </div>
            </li>
            <li className="flex gap-3 py-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <div className="space-y-1">
                {contact.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="block transition-colors duration-200 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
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
      </Reveal>

      <div className="border-t border-neutral bg-white">
        <p className="mx-auto max-w-6xl px-4 py-4 text-center text-xs text-charcoal/80 sm:px-6 sm:text-left lg:px-8">
          {copyright}
        </p>
      </div>
    </footer>
  );
}
