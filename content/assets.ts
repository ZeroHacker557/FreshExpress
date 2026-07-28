/**
 * Product imagery.
 *
 * The hero shot and the six category photos are real brand assets, supplied
 * as PNGs in /public/img. The courier band still uses a picsum.photos
 * placeholder — swap `COURIER_IMAGE` for a real photo when one exists and
 * drop `picsum.photos` from `images.remotePatterns` in next.config.ts.
 */

const ph = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/fx-${seed}/${w}/${h}`;

/**
 * Hero product shot. It is the LCP element, so it is loaded with priority.
 */
export const HERO_IMAGE = {
  src: "/img/hero.png",
  width: 1111,
  height: 1123,
};

/** Phone + floating produce shot used in the final download CTA. Transparent PNG. */
export const FINAL_CTA_IMAGE = {
  src: "/img/final-cta.png",
  width: 1122,
  height: 1402,
};

export const CATEGORY_IMAGES = {
  produce: "/img/categories/produce.png",
  meat: "/img/categories/meat.png",
  dairy: "/img/categories/dairy.png",
  bakery: "/img/categories/bakery.png",
  drinks: "/img/categories/drinks.png",
  home: "/img/categories/home.png",
};

export const COURIER_IMAGE = ph("courier", 1600, 900); // {{IMG_KURYER}}

/**
 * The in-phone app UI is drawn in code (see components/ui/PhoneFrame.tsx and
 * components/ui/AppScreen*.tsx) rather than screenshotted, so the site renders
 * correctly before real screenshots exist. Replace with next/image screenshots
 * at 1290×2796 (iPhone 15 Pro Max) when available: {{SCREENSHOTS_PATH}}.
 */
export const SCREENSHOTS_READY = false;

/**
 * Official App Store / Google Play badges.
 *
 * They are trademarked artwork and must not be redrawn or approximated, so
 * until the real SVGs exist the site renders neutral on-brand store buttons
 * instead. Download the official assets, drop them at the paths below and flip
 * `ready` to true.
 *   Apple  — developer.apple.com/app-store/marketing/guidelines/
 *   Google — play.google.com/intl/en_us/badges/
 */
export const OFFICIAL_BADGES = {
  ready: false,
  ios: "/badges/app-store.svg", // {{BADGE_APP_STORE}}
  android: "/badges/google-play.svg", // {{BADGE_GOOGLE_PLAY}}
};
