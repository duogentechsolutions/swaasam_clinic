import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { conditions } from "@/content/conditions";
import { articles } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => new URL(p, site.url).toString();
  const main = ["/", "/about", "/specialities", "/conditions", "/resources", "/book", "/contact"].map((p, i) => ({
    url: u(p), changeFrequency: "monthly" as const, priority: i === 0 ? 1 : 0.8,
  }));
  return [
    ...main,
    ...conditions.map((c) => ({ url: u(`/conditions/${c.slug}`), changeFrequency: "yearly" as const, priority: 0.7 })),
    ...articles.map((a) => ({ url: u(`/resources/${a.slug}`), changeFrequency: "yearly" as const, priority: 0.6, ...(a.date ? { lastModified: a.date } : {}) })),
    { url: u("/privacy"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
