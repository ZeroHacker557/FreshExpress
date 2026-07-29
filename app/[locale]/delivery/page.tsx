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
    title: d.pages.delivery.title,
    description: d.pages.delivery.intro,
    alternates: { canonical: `/${locale}/delivery` },
  };
}

export default async function DeliveryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const p = getDict(locale).pages.delivery;

  return <ContentPage title={p.title} intro={p.intro} blocks={p.blocks} />;
}
