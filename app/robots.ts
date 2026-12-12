import type { MetadataRoute } from "next";
import { firma } from "@/content/site";

// Entwurf: Suchmaschinen ausgesperrt. Nach Freigabe allow: "/" setzen und robots in layout.tsx auf index. [TODO]
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
    sitemap: `${firma.url}/sitemap.xml`,
  };
}
