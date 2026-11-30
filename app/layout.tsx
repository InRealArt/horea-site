import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { asset } from "@/lib/assets";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});
const sans = Jost({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const TITLE = "HORÉA – Artiste plasticienne à Strasbourg";
const DESCRIPTION =
  "HORÉA, artiste plasticienne à Strasbourg : peinture, photographie et sculpture. La Cathédrale, l’Opéra national du Rhin, la [Re]Belle Strasbourgeoise. Atelier-galerie sur rendez-vous.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "HORÉA",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [{ url: asset("/img/portrait.webp"), width: 1166, height: 1474, alt: "Portrait d’HORÉA en tablier d’atelier, dans une cour de Strasbourg" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [asset("/img/portrait.webp")] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
