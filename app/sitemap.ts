import type { MetadataRoute } from "next";
import { getSiteUrl, pageSeo } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const routes = [
    { path: pageSeo.experience.path, priority: 1, changeFrequency: "monthly" as const },
    { path: pageSeo.about.path, priority: 0.9, changeFrequency: "monthly" as const },
    { path: pageSeo.skills.path, priority: 0.8, changeFrequency: "monthly" as const },
    { path: pageSeo.projects.path, priority: 0.8, changeFrequency: "weekly" as const },
    { path: pageSeo.contact.path, priority: 0.7, changeFrequency: "yearly" as const },
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
