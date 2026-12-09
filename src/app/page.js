import JsonLd from "@/components/seo/JsonLd";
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
import { buildMetadata, webPageJsonLd } from "@/lib/seo";

const homeTitle =
  "EPC & Turnkey Industrial Plant Manufacturer in Pakistan | MechSmart";
const homeDescription =
  "EPC & turnkey process plants for food, dairy, chemical & plasticizer industries. Design, fabrication, installation & commissioning. Get a quote.";

export const metadata = buildMetadata({
  absoluteTitle: homeTitle,
  description: homeDescription,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "WebPage",
          name: homeTitle,
          description: homeDescription,
          path: "/",
        })}
      />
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
    </>
  );
}
