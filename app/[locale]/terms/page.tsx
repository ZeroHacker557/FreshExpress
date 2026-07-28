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
    title: d.terms.title,
    alternates: { canonical: `/${locale}/terms` },
    robots: { index: false, follow: true },
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const d = getDict(locale);

  return (
    <LegalPage
      title={d.terms.title}
      updatedLabel={d.terms.updated}
      body={d.terms.body}
    />
  );
}
