import PageHero from "@/components/sections/PageHero";
import IndustriesDetail from "@/components/sections/IndustriesDetail";
import QuoteCta from "@/components/sections/QuoteCta";

export const metadata = {
  title: "Industries We Serve | Food, Dairy, Chemical, Pharma",
  description:
    "Process engineering for food & beverage, dairy, plasticizers, pharmaceuticals, FMCG and oil & gas industries.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries" },
        ]}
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
