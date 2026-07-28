import type { MetadataRoute } from "next";
import { getDict } from "@/content/i18n";
import { DEFAULT_LOCALE } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  const d = getDict(DEFAULT_LOCALE);

  return {
    name: "Fresh Express",
    short_name: "Fresh Express",
    description: d.meta.description,
    start_url: `/${DEFAULT_LOCALE}`,
    display: "standalone",
    background_color: "#FBF9F4",
    theme_color: "#14A05A",
    lang: DEFAULT_LOCALE,
    // Stopgap icons generated from the brand mark (app/icon.tsx,
    // app/apple-icon.tsx). A real PWA install needs 192px and 512px PNGs:
    // add {{ICON_192}} and {{ICON_512}} to /public/icons and list them here.
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
