import { services, projects } from "@/data/site";

const baseUrl = "https://www.mechsmarteng.com";

const staticRoutes = [
  "",
  "/about",
  "/services",
  "/projects",
  "/industries",
  "/contact",
];

export default function sitemap() {
  const detailRoutes = [
    ...services.map((s) => `/services/${s.slug}`),
    ...projects.items.map((p) => `/projects/${p.slug}`),
  ];

  return [...staticRoutes, ...detailRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
