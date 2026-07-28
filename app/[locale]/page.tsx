import { getDict, isLocale } from "@/content/i18n";
import { SITE_URL, STORE } from "@/content/site";
import { getQrSvg } from "@/lib/qr";

import { Hero } from "@/components/hero/Hero";
import { TrustStrip } from "@/components/trust/TrustStrip";
import { AiSection } from "@/components/ai/AiSection";
import { Categories } from "@/components/categories/Categories";
import { HowItWorks } from "@/components/how/HowItWorks";
import { Features } from "@/components/features/Features";
import { Screens } from "@/components/screens/Screens";
import { BusinessSupply } from "@/components/business/BusinessSupply";
import { PartnerBand } from "@/components/partner/PartnerBand";
import { FinalCta } from "@/components/cta/FinalCta";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const d = getDict(locale);
  const qrSvg = await getQrSvg(STORE.qrTarget);
  const path = isLocale(locale) ? locale : "uz";

  /**
   * Structured data. `aggregateRating` is intentionally absent: it must not be
   * emitted until real, verified store ratings exist — a fabricated rating is
   * both a lie and a Google penalty.
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Fresh Express",
        url: SITE_URL,
        description: d.meta.description,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Fresh Express",
        inLanguage: path,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "MobileApplication",
        name: "Fresh Express",
        applicationCategory: "ShoppingApplication",
        operatingSystem: "iOS, Android",
        description: d.meta.description,
        installUrl: [STORE.ios, STORE.android],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero d={d} />
      <TrustStrip d={d} />
      <AiSection d={d} />
      <Categories d={d} />
      <HowItWorks d={d} />
      <Features d={d} />
      <Screens d={d} />
      <BusinessSupply d={d} locale={path} />
      <PartnerBand d={d} qrSvg={qrSvg} />
      <FinalCta d={d} qrSvg={qrSvg} />
    </>
  );
}
