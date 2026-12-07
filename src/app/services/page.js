import JsonLd from "@/components/seo/JsonLd";
import ServicesHero from "@/components/sections/ServicesHero";
import ServiceIndex from "@/components/sections/ServiceIndex";
import ServiceDetails from "@/components/sections/ServiceDetails";
import QuoteCta from "@/components/sections/QuoteCta";
import { services } from "@/data/site";
import {
  breadcrumbJsonLd,
  buildMetadata,
  servicesCatalogJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

const servicesTitle =
  "Industrial Engineering Services | EPC, Fabrication, HVAC";
const servicesDescription =
  "Turnkey plant manufacturing, design consultancy, SS fabrication, HVAC, automation & parts supply — complete industrial services under one roof.";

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
          breadcrumbJsonLd(
            [{ label: "Home", href: "/" }, { label: "Services" }],
            "/services",
          ),
        ]}
      />
      <ServicesHero />
      <ServiceIndex />
      <ServiceDetails />
      <QuoteCta />
    </>
  );
}
