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
    title: d.pages.about.title,
    description: d.pages.about.intro,
    alternates: { canonical: `/${locale}/about` },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const p = getDict(locale).pages.about;

  return <ContentPage title={p.title} intro={p.intro} blocks={p.blocks} />;
}
