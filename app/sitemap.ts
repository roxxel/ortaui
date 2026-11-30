import type { MetadataRoute } from "next";

import { docs } from "@/content/components";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/docs", priority: 0.9 },
    { path: "/docs/components", priority: 0.9 },
    { path: "/docs/design-language", priority: 0.7 },
    { path: "/docs/playground", priority: 0.6 },
    ...docs.map((d) => ({ path: `/docs/components/${d.slug}`, priority: 0.8 })),
  ];
  return pages.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    changeFrequency: "weekly",
    priority,
  }));
}
