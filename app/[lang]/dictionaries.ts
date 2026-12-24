import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { hasLocale, type Locale } from "@/lib/i18n";
import type fr from "./dictionaries/fr.json";

export type Dictionary = typeof fr;

// Chargés côté serveur seulement (next/root-params l’impose) : le JSON ne part pas dans le navigateur.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => import("./dictionaries/fr.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
};

export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return locale;
}

export const getDictionary = async () => dictionaries[await getLocale()]();
