import { Suspense } from "react";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/motion/Reveal";
import PageHero from "@/components/sections/PageHero";
import ContactInfo from "@/components/sections/ContactInfo";
import ContactForm from "@/components/sections/ContactForm";
import { contactPage } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

const contactTitle = "Contact MechSmart Engineering | Get a Project Quote";
const contactDescription =
  "Talk to our engineers about your plant project. Lahore & Peshawar, Pakistan. Call +92 321 9193748 or request a customized proposal.";

export const metadata = buildMetadata({
  absoluteTitle: contactTitle,
  description: contactDescription,
  path: "/contact",
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Contact Us" },
];

async function ContactFormWithParams({ searchParams }) {
  const { service, industry, project } = await searchParams;
  return (
    <ContactForm
      defaultService={service}
      defaultIndustry={industry}
      defaultProject={project}
    />
  );
}

export default function ContactPage({ searchParams }) {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            type: "ContactPage",
            name: contactTitle,
            description: contactDescription,
            path: "/contact",
          }),
          breadcrumbJsonLd(breadcrumbs, "/contact"),
        ]}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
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
