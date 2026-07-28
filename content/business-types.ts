/**
 * Kinds of business Fresh Express supplies. This is the wholesale/supply side
 * of the company and has nothing to do with the consumer app — restaurants,
 * cafés, hotels, private schools and the like order stock from us.
 *
 * `id` travels over the wire; the labels are per-locale so the Telegram
 * notification can always render in Uzbek whatever language was used.
 */

export type BusinessType = {
  id: string;
  uz: string;
  ru: string;
  en: string;
};

export const BUSINESS_TYPES: BusinessType[] = [
  { id: "restoran", uz: "Restoran", ru: "Ресторан", en: "Restaurant" },
  {
    id: "kafe",
    uz: "Kafe / choyxona",
    ru: "Кафе / чайхана",
    en: "Café / teahouse",
  },
  { id: "mehmonxona", uz: "Mehmonxona", ru: "Гостиница", en: "Hotel" },
  {
    id: "maktab",
    uz: "Xususiy maktab / bogʻcha",
    ru: "Частная школа / детский сад",
    en: "Private school / kindergarten",
  },
  {
    id: "katering",
    uz: "Katering / oshxona",
    ru: "Кейтеринг / столовая",
    en: "Catering / canteen",
  },
  {
    id: "dokon",
    uz: "Doʻkon / market",
    ru: "Магазин / маркет",
    en: "Shop / market",
  },
  { id: "boshqa", uz: "Boshqa biznes", ru: "Другой бизнес", en: "Other business" },
];

const BY_ID = new Map(BUSINESS_TYPES.map((b) => [b.id, b]));

export function isBusinessTypeId(value: string): boolean {
  return BY_ID.has(value);
}

/** Label for a business type id. Falls back to Uzbek, then to the raw id. */
export function businessTypeLabel(id: string, locale: "uz" | "ru" | "en" = "uz") {
  const type = BY_ID.get(id);
  if (!type) return id;
  return type[locale] ?? type.uz;
}
