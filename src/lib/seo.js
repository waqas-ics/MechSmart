import { company, contact } from "@/data/site";

export const SITE_URL = "https://www.mechsmarteng.com";
export const SITE_NAME = "MechSmart Engineering";
export const DEFAULT_OG_IMAGE = "/opengraph-image";

/**
 * Builds consistent Next.js App Router metadata with canonical URLs,
 * Open Graph, Twitter cards, and robots directives for indexable pages.
 */
export function buildMetadata({
  title,
  absoluteTitle,
  description,
  path = "/",
  type = "website",
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
}) {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const fullUrl = `${SITE_URL}${canonicalPath}`;
  const resolvedTitle = absoluteTitle || title;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title: resolvedTitle,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${resolvedTitle} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [image],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: company.legalName,
    alternateName: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/brand/mechsmart-logo.png`,
    },
    sameAs: ["https://www.linkedin.com/company/mechsolengineering/"],
    description: company.footerAbout,
    telephone: contact.phone,
    email: contact.emails[1],
    areaServed: ["Pakistan", "Middle East", "Bangladesh", "Africa"],
    address: [
      {
        "@type": "PostalAddress",
        name: contact.headOffice.label,
        streetAddress: "Chungi Amir Sidhu, DHA Road, Main Street Chandrai",
        addressLocality: "Lahore",
        addressCountry: "PK",
      },
      {
        "@type": "PostalAddress",
        name: contact.fabricationFacility.label,
        streetAddress: "Chungi Amir Sidhu, DHA Road, Main Street Chandrai",
        addressLocality: "Lahore",
        addressCountry: "PK",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contact.phone,
      email: contact.emails[1],
      contactType: "sales",
      availableLanguage: ["English"],
    },
    knowsAbout: [
      "Turnkey Plant Manufacturing (EPC)",
      "Process Plant Engineering",
      "Stainless Steel Fabrication",
      "HVAC & Utility Services",
      "Electrical & Automation Services",
      "Technical Parts Supply",
      "DOP/DOTP/TOTM Plasticizer Plants",
      "Dairy & Milk Powder Plants",
      "Food & Beverage Processing Lines",
      "Spray Dryers & Fluid Bed Dryers",
      "CIP Systems",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: company.footerAbout,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(items, currentPath) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const urlPath = item.href ?? currentPath;
      const itemUrl = urlPath
        ? urlPath === "/"
          ? SITE_URL
          : `${SITE_URL}${urlPath}`
        : undefined;
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        ...(itemUrl ? { item: itemUrl } : {}),
      };
    }),
  };
}

export function serviceJsonLd(service) {
  const serviceUrl = `${SITE_URL}/services/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.detail,
    url: serviceUrl,
    image: `${SITE_URL}${service.image}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: ["Pakistan", "Middle East", "Bangladesh", "Africa"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.scopeHeading,
      itemListElement: service.scope.map((scopeItem) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: scopeItem,
        },
      })),
    },
  };
}

export function projectJsonLd(project) {
  const projectUrl = `${SITE_URL}/projects/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${projectUrl}#case-study`,
    name: project.title,
    headline: `${project.title} — ${project.client}`,
    description: project.summary,
    url: projectUrl,
    image: `${SITE_URL}${project.image}`,
    creator: {
      "@id": `${SITE_URL}/#organization`,
    },
    about: {
      "@type": "Thing",
      name: project.scope,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": projectUrl,
    },
  };
}

export function servicesCatalogJsonLd(servicesList) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Industrial Engineering Services — MechSmart Engineering",
    itemListElement: servicesList.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${SITE_URL}/services/${service.slug}`,
    })),
  };
}

export function projectsCatalogJsonLd(projectsList) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Industrial Engineering Projects — MechSmart Engineering",
    itemListElement: projectsList.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${project.title} (${project.client})`,
      url: `${SITE_URL}/projects/${project.slug}`,
    })),
  };
}

export function webPageJsonLd({ type = "WebPage", name, description, path }) {
  const pageUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    description,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en",
  };
}

export function faqJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
