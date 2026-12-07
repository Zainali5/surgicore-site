import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS, SITE, productUrl } from "@/lib/data";

// Lists every page so search engines can find them all.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({ url: `${SITE.url}${path}`, priority });
  return [
    page("/", 1),
    page("/products", 0.9),
    ...CATEGORIES.map((c) => page(`/products/${c.slug}`, 0.8)),
    ...PRODUCTS.map((p) => page(productUrl(p), 0.7)),
    page("/about", 0.6),
    page("/how-to-order", 0.6),
    page("/contact", 0.7),
  ];
}
