import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const languages = Object.fromEntries(
    LOCALES.map((l) => [l, `${SITE_URL}/${l}`]),
  );

  return LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: locale === "uz" ? 1 : 0.8,
    alternates: { languages },
  }));
}
