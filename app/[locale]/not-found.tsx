import { getDict } from "@/content/i18n";
import { DEFAULT_LOCALE } from "@/content/site";
import { NotFoundBody } from "@/components/legal/NotFoundBody";

/**
 * not-found.tsx receives no params, so it renders in the default locale.
 * The surrounding layout still supplies the correct <html lang>.
 */
export default function LocaleNotFound() {
  return <NotFoundBody d={getDict(DEFAULT_LOCALE)} locale={DEFAULT_LOCALE} />;
}
