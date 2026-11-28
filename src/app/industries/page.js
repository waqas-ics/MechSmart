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
        eyebrow="Industries We Serve"
        title="Process Industries, Deeply Understood"
        intro="Every industry has its own process logic, hygiene standards, and failure modes. We've worked deep inside these sectors — as the engineers responsible for keeping their plants running."
        image="/images/company/who-we-are-factory.jpg"
      />
      <IndustriesDetail />
      <QuoteCta />
    </>
  );
}
