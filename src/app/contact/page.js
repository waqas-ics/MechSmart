import { Suspense } from "react";
import Reveal from "@/components/motion/Reveal";
import PageHero from "@/components/sections/PageHero";
import ContactInfo from "@/components/sections/ContactInfo";
import ContactForm from "@/components/sections/ContactForm";
import { contactPage } from "@/data/site";

export const metadata = {
  title: "Contact MechSmart Engineering | Get a Project Quote",
  description:
    "Talk to our engineers about your plant project. Lahore & Peshawar, Pakistan. Call +92 321 9193748 or request a customized proposal.",
};

async function ContactFormWithParams({ searchParams }) {
  const { service } = await searchParams;
  return <ContactForm defaultService={service} />;
}

export default function ContactPage({ searchParams }) {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        eyebrow="Contact Us"
        title={contactPage.heading}
        intro={contactPage.intro}
      />
      <div className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-14 lg:px-8 lg:py-20">
          <ContactInfo />
          <Reveal delay={90}>
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithParams searchParams={searchParams} />
            </Suspense>
          </Reveal>
        </div>
      </div>
    </>
  );
}
