import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/sections/PageHero";
import IndustriesDetail from "@/components/sections/IndustriesDetail";
import QuoteCta from "@/components/sections/QuoteCta";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

const industriesTitle =
  "Industries We Serve | Food, Dairy, Chemical, Pharma";
const industriesDescription =
  "Process engineering for food & beverage, dairy, plasticizers, pharmaceuticals, FMCG and oil & gas industries.";

export const metadata = buildMetadata({
  absoluteTitle: industriesTitle,
  description: industriesDescription,
  path: "/industries",
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Industries" },
];

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            type: "WebPage",
            name: industriesTitle,
            description: industriesDescription,
            path: "/industries",
          }),
          breadcrumbJsonLd(breadcrumbs, "/industries"),
        ]}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Industries We Serve"
        title="Process Industries, Deeply Understood"
        intro="Food, dairy, chemicals, pharmaceuticals, FMCG, and energy — the sectors where MechSmart's engineers have kept plants running for years."
        image="/images/company/industrial-pipes.jpg"
      />
      <IndustriesDetail />
      <QuoteCta />
    </>
  );
}
