import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/sections/PageHero";
import ProjectsGrid from "@/components/sections/ProjectsGrid";
import QuoteCta from "@/components/sections/QuoteCta";
import { projects } from "@/data/site";
import {
  breadcrumbJsonLd,
  buildMetadata,
  projectsCatalogJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

const projectsTitle =
  "Industrial Projects & Case Studies | MechSmart Engineering";
const projectsDescription =
  "DOP/DOTP plasticizer plants, milk powder plants, ketchup & egg pasteurization projects delivered from design to commissioning.";

export const metadata = buildMetadata({
  absoluteTitle: projectsTitle,
  description: projectsDescription,
  path: "/projects",
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Projects" },
];

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            type: "CollectionPage",
            name: projectsTitle,
            description: projectsDescription,
            path: "/projects",
          }),
          projectsCatalogJsonLd(projects.items),
          breadcrumbJsonLd(breadcrumbs, "/projects"),
        ]}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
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
