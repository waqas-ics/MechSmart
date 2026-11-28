import ServicesHero from "@/components/sections/ServicesHero";
import ServiceIndex from "@/components/sections/ServiceIndex";
import ServiceDetails from "@/components/sections/ServiceDetails";
import QuoteCta from "@/components/sections/QuoteCta";

export const metadata = {
  title: "Industrial Engineering Services | EPC, Fabrication, HVAC",
  description:
    "Turnkey plant manufacturing, design consultancy, SS fabrication, HVAC, automation & parts supply — complete industrial services under one roof.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceIndex />
      <ServiceDetails />
      <QuoteCta />
    </>
  );
}
