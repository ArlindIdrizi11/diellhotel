import type { MetadataRoute } from "next";
import { origin } from "./urls";

export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot"],
        allow: "/",
      },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: origin + "/sitemap.xml",
  };
}
