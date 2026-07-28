import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";

import { getDict } from "@/content/i18n";
import { DEFAULT_LOCALE, HTML_LANG } from "@/content/site";
import { NotFoundBody } from "@/components/legal/NotFoundBody";

/**
 * Global 404 for URLs that never reach a locale segment.
 *
 * The root layout of this app lives at `app/[locale]/layout.tsx`, so this route
 * sits outside every layout and must supply its own <html>/<body>.
 * Enabled by `experimental.globalNotFound` in next.config.ts.
 */
const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["400", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 — Fresh Express",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  const d = getDict(DEFAULT_LOCALE);

  return (
    <html
      lang={HTML_LANG[DEFAULT_LOCALE]}
      className={`${bricolage.variable} ${manrope.variable}`}
    >
      <body>
        <main id="main">
          <NotFoundBody d={d} locale={DEFAULT_LOCALE} />
        </main>
      </body>
    </html>
  );
}
