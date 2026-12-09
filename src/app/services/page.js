import JsonLd from "@/components/seo/JsonLd";
import ServicesHero from "@/components/sections/ServicesHero";
import ServiceIndex from "@/components/sections/ServiceIndex";
import ServiceDetails from "@/components/sections/ServiceDetails";
import QuoteCta from "@/components/sections/QuoteCta";
import Faq from "@/components/sections/Faq";
import { services, servicesFaq } from "@/data/site";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  buildMetadata,
  servicesCatalogJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

const servicesTitle =
  "Industrial Engineering Services in Pakistan | EPC, Fabrication, HVAC";
const servicesDescription =
  "Turnkey plant manufacturing, design consultancy, SS fabrication, HVAC, automation & parts supply — complete EPC services for Pakistani industry.";

export const metadata = buildMetadata({
  absoluteTitle: servicesTitle,
  description: servicesDescription,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            type: "CollectionPage",
            name: servicesTitle,
            description: servicesDescription,
            path: "/services",
          }),
          servicesCatalogJsonLd(services),
          faqJsonLd(servicesFaq.items),
          breadcrumbJsonLd(
            [{ label: "Home", href: "/" }, { label: "Services" }],
            "/services",
          ),
        ]}
      />
      <ServicesHero />
      <ServiceIndex />
      <ServiceDetails />
      <Faq data={servicesFaq} />
      <QuoteCta />
    </>
  );
}
