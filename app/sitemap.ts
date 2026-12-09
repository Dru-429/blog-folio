import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = absoluteUrl();
  return home ? [{ url: home }] : [];
}
