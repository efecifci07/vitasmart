import type { MetadataRoute } from "next";
import { allPaths, locales, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: { languages: { tr: `${siteUrl}/tr${path}`, en: `${siteUrl}/en${path}` } },
    })),
  );
}
