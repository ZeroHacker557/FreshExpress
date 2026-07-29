import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const languages = Object.fromEntries(
    LOCALES.map((l) => [l, `${SITE_URL}/${l}`]),
  );

  const home = LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: locale === "uz" ? 1 : 0.8,
    alternates: { languages },
  }));

  // Standalone pages reachable from the footer.
  const pages = ["business", "about", "faq", "delivery", "payment", "contact"];
  const rest = LOCALES.flatMap((locale) =>
    pages.map((page) => ({
      url: `${SITE_URL}/${locale}/${page}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  );

  return [...home, ...rest];
}
