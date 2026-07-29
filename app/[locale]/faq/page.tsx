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
    title: d.pages.faq.title,
    description: d.pages.faq.intro,
    alternates: { canonical: `/${locale}/faq` },
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const p = getDict(locale).pages.faq;

  return <ContentPage title={p.title} intro={p.intro} blocks={p.blocks} />;
}
