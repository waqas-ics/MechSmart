import PageHero from "@/components/sections/PageHero";
import AboutIntro from "@/components/sections/AboutIntro";
import AboutExperience from "@/components/sections/AboutExperience";
import AboutPrinciples from "@/components/sections/AboutPrinciples";
import QuoteCta from "@/components/sections/QuoteCta";

export const metadata = {
  title: "About MechSmart Engineering | EPC & Turnkey Experts",
  description:
    "Lahore-based engineering group delivering turnkey plants across Pakistan, the Middle East & Africa. Meet the team behind 40+ industrial projects.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        eyebrow="About Us"
        title="An Engineering & Technology Group Built on Delivery"
        intro="An industrial EPC and turnkey engineering company headquartered in Lahore — delivering complete plants, systems, and services across Pakistan, the Middle East, Bangladesh, and Africa."
        image="/images/company/about-engineering.jpg"
      />
      <AboutIntro />
      <AboutExperience />
      <AboutPrinciples />
      <QuoteCta />
    </>
  );
}
