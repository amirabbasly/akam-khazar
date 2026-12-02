import type { MetadataRoute } from "next";
import { news, opportunities, sectors, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/investment-areas", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/approach", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/opportunities", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/news", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return [
    ...staticRoutes.map((r) => ({
      url: `${site.url}${r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...sectors.map((s) => ({
      url: `${site.url}/investment-areas/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...opportunities.map((o) => ({
      url: `${site.url}/opportunities/${o.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...news.map((n) => ({
      url: `${site.url}/news/${n.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
