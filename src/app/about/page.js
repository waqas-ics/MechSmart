import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/sections/PageHero";
import AboutIntro from "@/components/sections/AboutIntro";
import AboutExperience from "@/components/sections/AboutExperience";
import AboutLeadership from "@/components/sections/AboutLeadership";
import AboutPrinciples from "@/components/sections/AboutPrinciples";
import QuoteCta from "@/components/sections/QuoteCta";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

const aboutTitle = "About MechSmart Engineering | EPC & Turnkey Experts";
const aboutDescription =
  "Lahore-based EPC and turnkey engineering group delivering process plants across Pakistan, the Middle East, Bangladesh, and Africa.";

export const metadata = buildMetadata({
  absoluteTitle: aboutTitle,
  description: aboutDescription,
  path: "/about",
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "About Us" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            type: "AboutPage",
            name: aboutTitle,
            description: aboutDescription,
            path: "/about",
          }),
          breadcrumbJsonLd(breadcrumbs, "/about"),
        ]}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="About Us"
        title="An Engineering & Technology Group Built on Delivery"
        intro="An industrial EPC and turnkey engineering company headquartered in Lahore — delivering complete plants, systems, and services across Pakistan, the Middle East, Bangladesh, and Africa."
        image="/images/company/about-engineering.jpg"
      />
      <AboutIntro />
      <AboutExperience />
      <AboutLeadership />
      <AboutPrinciples />
      <QuoteCta />
    </>
  );
}
