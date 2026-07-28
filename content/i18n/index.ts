import { LOCALES, DEFAULT_LOCALE, type Locale } from "@/content/site";
import { uz, type Dict } from "./uz";
import { ru } from "./ru";
import { en } from "./en";

const DICTS: Record<Locale, Dict> = { uz, ru, en };

export function getDict(locale: string): Dict {
  return DICTS[(locale as Locale) ?? DEFAULT_LOCALE] ?? DICTS[DEFAULT_LOCALE];
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export const LOCALE_LABELS: Record<Locale, { short: string; full: string }> = {
  uz: { short: "UZ", full: "Oʻzbekcha" },
  ru: { short: "RU", full: "Русский" },
  en: { short: "EN", full: "English" },
};

export type { Dict };
