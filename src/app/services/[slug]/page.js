import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/sections/PageHero";
import ServiceDetail from "@/components/sections/ServiceDetail";
import QuoteCta from "@/components/sections/QuoteCta";
import { services } from "@/data/site";
import {
  breadcrumbJsonLd,
  buildMetadata,
  serviceJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.metaDescription || service.excerpt,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.title },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(service),
          breadcrumbJsonLd(breadcrumbs, `/services/${service.slug}`),
        ]}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
        title={service.title}
        intro={service.excerpt}
        image={service.image}
      />
      <ServiceDetail service={service} />
      <QuoteCta />
    </>
  );
}
