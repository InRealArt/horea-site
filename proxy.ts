import { NextResponse, type NextRequest } from "next/server";
import { locales } from "@/lib/i18n";
import { preferredLocale } from "@/lib/locale";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request.headers.get("accept-language"))}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = {
  // Ni les fichiers internes de Next, ni les fichiers (médias, icône, robots.txt, sitemap.xml).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
