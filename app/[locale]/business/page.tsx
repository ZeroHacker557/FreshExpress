import type { Metadata } from "next";
import { getDict, isLocale } from "@/content/i18n";
import { DEFAULT_LOCALE, SITE_URL } from "@/content/site";

import { BusinessHero } from "@/components/business/BusinessHero";
import { Clients } from "@/components/business/Clients";
import { SupplyCatalogue } from "@/components/business/SupplyCatalogue";
import { SupplyProcess } from "@/components/business/SupplyProcess";
import { WhyUs } from "@/components/business/WhyUs";
import { AboutSupply } from "@/components/business/AboutSupply";
import { BusinessFormSection } from "@/components/business/BusinessFormSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const b = getDict(locale).business;

  return {
    title: b.meta.title,
    description: b.meta.description,
    alternates: {
      canonical: `/${locale}/business`,
      languages: {
        uz: "/uz/business",
        ru: "/ru/business",
        en: "/en/business",
        "x-default": "/uz/business",
      },
    },
    openGraph: {
      type: "website",
      url: `/${locale}/business`,
      title: b.meta.title,
      description: b.meta.description,
    },
  };
}

export default async function BusinessPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const d = getDict(locale);
  const path = isLocale(locale) ? locale : DEFAULT_LOCALE;

  /** Structured data for the wholesale arm, distinct from the app listing. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: d.business.meta.title,
    description: d.business.meta.description,
    serviceType: d.business.eyebrow,
    areaServed: "UZ",
    provider: { "@id": `${SITE_URL}/#organization` },
    audience: {
      "@type": "BusinessAudience",
      name: d.business.clients.title,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <BusinessHero d={d} locale={path} />
      <SupplyCatalogue d={d} />
      <Clients d={d} locale={path} />
      <SupplyProcess d={d} />
      <WhyUs d={d} />
      <AboutSupply d={d} />
      <BusinessFormSection d={d} locale={path} />
    </>
  );
}
