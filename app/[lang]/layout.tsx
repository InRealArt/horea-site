import type { Metadata } from "next";
import { asset } from "@/lib/assets";
import { languageAlternates, locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { fontVariables } from "../fonts";
import "../globals.css";
import { getDictionary, getLocale } from "./dictionaries";

const OG_LOCALE = { fr: "fr_FR", en: "en_GB" };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = await getDictionary();
  const { title, description } = meta;
  const image = asset("/img/portrait.webp");

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: `/${locale}`, languages: languageAlternates() },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: Object.values(OG_LOCALE).filter((l) => l !== OG_LOCALE[locale]),
      siteName: "HORÉA",
      title,
      description,
      url: `/${locale}`,
      images: [{ url: image, width: 1166, height: 1474, alt: meta.portraitAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <html lang={await getLocale()} className={fontVariables} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
