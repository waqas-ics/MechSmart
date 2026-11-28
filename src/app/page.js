import Hero from "@/components/sections/Hero";
import WhoWeAre from "@/components/sections/WhoWeAre";
import TrustedPartner from "@/components/sections/TrustedPartner";
import Excellence from "@/components/sections/Excellence";
import ServicesOverview from "@/components/sections/ServicesOverview";
import Process from "@/components/sections/Process";
import Projects from "@/components/sections/Projects";
import Industries from "@/components/sections/Industries";
import ClientSectors from "@/components/sections/ClientSectors";
import QuoteCta from "@/components/sections/QuoteCta";
import Newsletter from "@/components/sections/Newsletter";

export const metadata = {
  title: "Turnkey Industrial Plant Manufacturer in Pakistan | MechSmart",
  description:
    "EPC & turnkey process plants for food, dairy, chemical & plasticizer industries. Design, fabrication, installation & commissioning. Get a quote.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <TrustedPartner />
      <Excellence />
      <ServicesOverview />
      <Process />
      <Projects />
      <Industries />
      <ClientSectors />
      <QuoteCta />
      <Newsletter />
    </>
  );
}
