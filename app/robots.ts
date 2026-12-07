import type { MetadataRoute } from "next";
import { IS_LIVE, SITE } from "@/lib/data";

// On the real domain: allow everything except the admin area, and point to the sitemap.
// On concept/preview deployments: block crawlers so the concept never shows up in Google.
export default function robots(): MetadataRoute.Robots {
  if (!IS_LIVE) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
