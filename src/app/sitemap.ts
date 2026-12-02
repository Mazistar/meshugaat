import type { MetadataRoute } from "next";
import { navigation, siteConfig } from "@/lib/site";
import { essays } from "@/lib/content/placeholder-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = navigation.map((item) => ({
    url: new URL(item.href, siteConfig.url).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.7,
  }));

  const essayPages: MetadataRoute.Sitemap = essays.map((essay) => ({
    url: new URL(`/essays/${essay.slug}`, siteConfig.url).toString(),
    lastModified: new Date(essay.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...essayPages];
}
