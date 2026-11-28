import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import ProjectDetail from "@/components/sections/ProjectDetail";
import QuoteCta from "@/components/sections/QuoteCta";
import { projects } from "@/data/site";

export function generateStaticParams() {
  return projects.items.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.items.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${project.client}`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.items.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
        eyebrow={project.scope}
        title={project.title}
        intro={`Delivered by MechSmart's engineering team for ${project.client}.`}
        image={project.image}
      />
      <ProjectDetail project={project} />
      <QuoteCta />
    </>
  );
}
