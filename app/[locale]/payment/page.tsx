import type { Metadata } from "next";
import { getDict } from "@/content/i18n";
import { ContentPage } from "@/components/legal/ContentPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDict(locale);
  return {
    title: d.pages.payment.title,
    description: d.pages.payment.intro,
    alternates: { canonical: `/${locale}/payment` },
  };
}

export default async function PaymentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const p = getDict(locale).pages.payment;

  return <ContentPage title={p.title} intro={p.intro} blocks={p.blocks} />;
}
