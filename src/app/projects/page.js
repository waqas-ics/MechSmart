import PageHero from "@/components/sections/PageHero";
import ProjectsGrid from "@/components/sections/ProjectsGrid";
import QuoteCta from "@/components/sections/QuoteCta";

export const metadata = {
  title: "Industrial Projects & Case Studies | MechSmart Engineering",
  description:
    "DOP/DOTP plasticizer plants, milk powder plants, ketchup & egg pasteurization projects delivered from design to commissioning.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects" },
        ]}
        eyebrow="Our Track Record"
        title="Projects That Prove Our Capability"
        intro="From greenfield turnkey plants to reliability upgrades on operating facilities — explore the work delivered by MechSmart's engineering team."
        image="/images/company/hero-industrial.jpg"
      />
      <ProjectsGrid />
      <QuoteCta />
    </>
  );
}
