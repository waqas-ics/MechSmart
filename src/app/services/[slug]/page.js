import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import ServiceDetail from "@/components/sections/ServiceDetail";
import QuoteCta from "@/components/sections/QuoteCta";
import { services } from "@/data/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.detail,
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        title={service.title}
        intro={service.excerpt}
        image={service.image}
      />
      <ServiceDetail service={service} />
      <QuoteCta />
    </>
  );
}
