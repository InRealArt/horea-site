import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: "404 – HORÉA" };

// Hors de app/[lang] : aucune langue n’est connue ici, la page est donc bilingue.
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={fontVariables}>
      <body>
        <main className="band">
          <div className="in">
            <h1>404</h1>
            <p>Cette page n’existe pas. <Link href="/fr">Retour à l’accueil</Link></p>
            <p lang="en">This page does not exist. <Link href="/en">Back to the home page</Link></p>
          </div>
        </main>
      </body>
    </html>
  );
}
