import type { MetadataRoute } from "next";
import { firma } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/leistungen", "/ueber-uns", "/karriere", "/kontakt"].map((p) => ({
    url: `${firma.url}${p}`,
    changeFrequency: p === "/karriere" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.8,
  }));
}
