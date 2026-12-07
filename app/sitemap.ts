import type { MetadataRoute } from "next";
import { DEPARTMENTS, FAMILIES, SITE, familyUrl } from "@/lib/data";

// Lists every page so search engines can find them all.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({ url: `${SITE.url}${path}`, priority });
  return [
    page("/", 1),
    page("/products", 0.9),
    ...DEPARTMENTS.map((d) => page(`/products/${d.slug}`, 0.8)),
    ...FAMILIES.map((f) => page(familyUrl(f), 0.7)),
    page("/catalogue", 0.7),
    page("/contact", 0.7),
    page("/how-to-order", 0.6),
    page("/about", 0.6),
    page("/faqs", 0.6),
    page("/delivery", 0.4),
    page("/returns", 0.4),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
