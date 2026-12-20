import type { MetadataRoute } from "next";
import { alternates, locales, pageUrl } from "./urls";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((lang) => ({
    url: pageUrl(lang),
    alternates: { languages: alternates },
  }));
}
