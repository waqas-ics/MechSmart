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
        eyebrow="About Us"
        title="An Engineering & Technology Group Built on Delivery"
        intro="MechSmart Engineering (Pvt.) Limited is an industrial EPC and turnkey engineering company headquartered in Lahore, Pakistan — taking single-point responsibility for the entire project lifecycle, from first drawing to first product."
        image="/images/company/about-engineering.jpg"
      />
      <AboutIntro />
      <AboutExperience />
      <AboutPrinciples />
      <QuoteCta />
    </>
  );
}
