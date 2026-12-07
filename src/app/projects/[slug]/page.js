import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/sections/PageHero";
import ProjectDetail from "@/components/sections/ProjectDetail";
import QuoteCta from "@/components/sections/QuoteCta";
import { projects } from "@/data/site";
import {
  breadcrumbJsonLd,
  buildMetadata,
  projectJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return projects.items.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.items.find((p) => p.slug === slug);
  if (!project) return {};
  const withClient = `${project.title} — ${project.client}`;
  return buildMetadata({
    title: withClient.length <= 42 ? withClient : project.title,
    description: project.metaDescription || project.summary,
    path: `/projects/${project.slug}`,
    type: "article",
  });
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.items.find((p) => p.slug === slug);
  if (!project) notFound();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: project.title },
  ];

  return (
    <>
      <JsonLd
        data={[
          projectJsonLd(project),
          breadcrumbJsonLd(breadcrumbs, `/projects/${project.slug}`),
        ]}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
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
