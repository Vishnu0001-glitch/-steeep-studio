import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  // Fictional concept pages are deliberately noindex.
  return [{ url: siteUrl.origin + "/" }];
}
