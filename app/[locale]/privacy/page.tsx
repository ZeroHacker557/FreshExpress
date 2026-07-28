import type { Metadata } from "next";
import { getDict } from "@/content/i18n";
import { LegalPage } from "@/components/legal/LegalPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDict(locale);
  return {
    title: d.privacy.title,
    alternates: { canonical: `/${locale}/privacy` },
    robots: { index: false, follow: true },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const d = getDict(locale);

  return (
    <LegalPage
      title={d.privacy.title}
      updatedLabel={d.privacy.updated}
      body={d.privacy.body}
    />
  );
}
