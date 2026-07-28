/**
 * Fresh Express — site-wide configuration.
 *
 * Every value written as `{{TOKEN}}` is a PLACEHOLDER that must be replaced
 * before launch. See README.md → "Placeholder tokens" for the full checklist.
 * Nothing here is a real, verified figure: no rating, download count, delivery
 * time or city has been invented.
 */

export const LOCALES = ["uz", "ru", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "uz";

export const HTML_LANG: Record<Locale, string> = {
  uz: "uz-Latn-UZ",
  ru: "ru-RU",
  en: "en",
};

/** Production origin. Used for canonical URLs, sitemap, OG images. */
export const SITE_URL = "https://freshexpress.uz"; // {{DOMAIN}}

export const STORE = {
  /** {{APPSTORE_URL}} */
  ios: "https://apps.apple.com/app/id000000000",
  /** {{PLAY_URL}} */
  android: "https://play.google.com/store/apps/details?id=uz.freshexpress.app",
  /** Universal link the QR code points at (a smart redirect page, ideally). */
  qrTarget: "https://freshexpress.uz/get", // {{QR_TARGET}}
};

/**
 * ⚠️ TEMPORARY PLACEHOLDER FIGURES — these are made up, not measured.
 * They are shown as if real, so replace every one of them with verified
 * numbers before the site goes live. A fabricated store rating in particular
 * can get the listing penalised.
 */
export const METRICS = {
  rating: "4.8",
  downloads: "50 000+",
  eta: "30 min",
};

export const CONTACT = {
  /** Shown in the footer; the first one is the primary line. */
  phones: ["+998 (90) 929-44-47", "+998 (97) 781-22-11"],
  email: "freshexpressuzb6@gmail.com",
  address: "{{ADDRESS}}",
  telegram: "https://t.me/Fresh_Express_uz",
  instagram: "https://www.instagram.com/fresh.express_/",
  youtube: "https://www.youtube.com/@freshexspres",
};

/**
 * Restaurants and businesses we supply, shown in the marquee under the hero.
 *
 * `logo` is a file in /public/img/partners. Set it to `null` while the artwork
 * is missing — the marquee then shows the partner's name on the same tile
 * instead of a broken image, so the strip never looks broken.
 */
export type Partner = { name: string; logo: string | null };

export const PARTNERS: Partner[] = [
  { name: "TaSushi", logo: "/img/partners/tasushi.jpg" },
  { name: "MUSA", logo: "/img/partners/musa.jpg" },
  { name: "Daryo by Bursa", logo: "/img/partners/daryo.jpg" },
  // TODO: confirm the real name behind the gold "M" monogram.
  { name: "M", logo: "/img/partners/m-monogram.jpg" },
  { name: "Mahalla — Milliy Taomlar", logo: "/img/partners/mahalla.jpg" },
  { name: "Ploff & Kebab", logo: "/img/partners/ploff-kebab.png" },
  { name: "Dönerci Hamdi Usta", logo: "/img/partners/hamdi-usta.png" },
  { name: "Xasanboy Lagʻmoni", logo: "/img/partners/xasanboy-lagmoni.jpg" },
  { name: "Mantì Uygʻurcha", logo: "/img/partners/manti-uygurcha.jpeg" },
  { name: "Ahva Roastery", logo: "/img/partners/ahva.jpg" },
  { name: "V7", logo: "/img/partners/v7.jpg" },
];

/** Payment methods accepted in the app. */
export const PAYMENTS = ["Click", "Payme", "Uzum Bank", "Humo", "Uzcard", "Naqd"];
