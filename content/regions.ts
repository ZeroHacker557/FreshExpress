/**
 * Administrative regions of Uzbekistan, used by the restaurant application
 * form. `id` is what travels over the wire; the labels are per-locale so the
 * Telegram notification can always be rendered in Uzbek regardless of which
 * language the applicant filled the form in.
 */

export type Region = {
  id: string;
  uz: string;
  ru: string;
  en: string;
};

export const REGIONS: Region[] = [
  {
    id: "toshkent-shahri",
    uz: "Toshkent shahri",
    ru: "город Ташкент",
    en: "Tashkent city",
  },
  {
    id: "toshkent",
    uz: "Toshkent viloyati",
    ru: "Ташкентская область",
    en: "Tashkent region",
  },
  { id: "andijon", uz: "Andijon", ru: "Андижанская область", en: "Andijan" },
  { id: "buxoro", uz: "Buxoro", ru: "Бухарская область", en: "Bukhara" },
  { id: "fargona", uz: "Fargʻona", ru: "Ферганская область", en: "Fergana" },
  { id: "jizzax", uz: "Jizzax", ru: "Джизакская область", en: "Jizzakh" },
  { id: "xorazm", uz: "Xorazm", ru: "Хорезмская область", en: "Khorezm" },
  { id: "namangan", uz: "Namangan", ru: "Наманганская область", en: "Namangan" },
  { id: "navoiy", uz: "Navoiy", ru: "Навоийская область", en: "Navoiy" },
  {
    id: "qashqadaryo",
    uz: "Qashqadaryo",
    ru: "Кашкадарьинская область",
    en: "Kashkadarya",
  },
  {
    id: "qoraqalpogiston",
    uz: "Qoraqalpogʻiston Respublikasi",
    ru: "Республика Каракалпакстан",
    en: "Karakalpakstan",
  },
  {
    id: "samarqand",
    uz: "Samarqand",
    ru: "Самаркандская область",
    en: "Samarkand",
  },
  {
    id: "sirdaryo",
    uz: "Sirdaryo",
    ru: "Сырдарьинская область",
    en: "Sirdarya",
  },
  {
    id: "surxondaryo",
    uz: "Surxondaryo",
    ru: "Сурхандарьинская область",
    en: "Surkhandarya",
  },
];

const BY_ID = new Map(REGIONS.map((r) => [r.id, r]));

export function isRegionId(value: string): boolean {
  return BY_ID.has(value);
}

/** Label for a region id. Falls back to Uzbek, then to the raw id. */
export function regionLabel(id: string, locale: "uz" | "ru" | "en" = "uz") {
  const region = BY_ID.get(id);
  if (!region) return id;
  return region[locale] ?? region.uz;
}
