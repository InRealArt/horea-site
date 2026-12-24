// Sans import : le proxy, le sitemap et les Server Components partagent cette liste.
export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Alternatives hreflang. La racine, qui redirige selon le navigateur, sert de x-default. */
export const languageAlternates = (base = "") => ({ fr: `${base}/fr`, en: `${base}/en`, "x-default": base || "/" });
