import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { defaultLocale, locales, type Locale } from "./i18n";

/** Langue du site la plus proche de l’en-tête Accept-Language, le français à défaut. */
export function preferredLocale(acceptLanguage: string | null): Locale {
  const headers = { "accept-language": acceptLanguage ?? "" };
  // « * » ou « en_US » ne sont pas des étiquettes valides : une seule ferait échouer tout le matcher.
  const languages = new Negotiator({ headers }).languages().filter(isLanguageTag);
  return match(languages, locales, defaultLocale) as Locale;
}

function isLanguageTag(tag: string): boolean {
  try {
    return Intl.getCanonicalLocales(tag).length > 0;
  } catch {
    return false;
  }
}
