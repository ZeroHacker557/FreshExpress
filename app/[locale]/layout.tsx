import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "../globals.css";

import { getDict, isLocale } from "@/content/i18n";
import { HTML_LANG, LOCALES, SITE_URL, STORE, type Locale } from "@/content/site";
import { Header } from "@/components/header/Header";
import { Footer } from "@/components/footer/Footer";
import { getQrSvg } from "@/lib/qr";

/**
 * Display face. Bricolage Grotesque covers Latin + Latin Extended, so Uzbek
 * oʻ / gʻ / ʼ render correctly. It has no Cyrillic — globals.css falls the
 * Russian locale back to Manrope 800 for headings, deliberately.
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

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDict(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: d.meta.title, template: "%s — Fresh Express" },
    description: d.meta.description,
    applicationName: "Fresh Express",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        uz: "/uz",
        ru: "/ru",
        en: "/en",
        "x-default": "/uz",
      },
    },
    openGraph: {
      type: "website",
      siteName: "Fresh Express",
      locale: HTML_LANG[locale],
      url: `/${locale}`,
      title: d.meta.title,
      description: d.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: d.meta.title,
      description: d.meta.description,
    },
    robots: { index: true, follow: true },
    manifest: "/manifest.webmanifest",
  };
}

/**
 * Sets the theme class before first paint so a dark-mode visitor never sees a
 * flash of the light palette.
 */
const THEME_SCRIPT = `try{var t=localStorage.getItem("fx-theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme:dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const d = getDict(locale);
  const qrSvg = await getQrSvg(STORE.qrTarget);

  return (
    <html
      lang={HTML_LANG[locale as Locale]}
      className={`${bricolage.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only rounded-full bg-green-cta px-5 py-3 text-white focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100"
        >
          {d.common.skipToContent}
        </a>

        <Header d={d} locale={locale} qrSvg={qrSvg} />
        <main id="main">{children}</main>
        <Footer d={d} locale={locale} />
      </body>
    </html>
  );
}
