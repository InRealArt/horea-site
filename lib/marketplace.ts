// Généré par scripts/match-marketplace.mjs : ne pas modifier à la main.
// Fiche de chaque œuvre sur https://alsace-rebelle.com. kind: "print" = seul le tirage « carré » existe ; check = rapprochement à confirmer.
export type MarketLink = { url: string; product: string; kind: "original" | "print"; score: number; check?: boolean };

export const MARKET: Record<string, MarketLink> = {
  "cath-jaune-h": { url: "https://alsace-rebelle.com/la-cathedrale-de-strasbourg/26-cathedrale-de-strasbourg-lumiere", product: "LUMIÈRE / La Cathédrale de Strasbourg", kind: "original", score: 1 },
  "belle-bleu-h": { url: "https://alsace-rebelle.com/carres-hore/18-66-la-belle-strasbourgeoise-grace", product: "GRÂCE / La Belle Strasbourgeoise", kind: "print", score: 1 },
  "cath-rose2-h": { url: "https://alsace-rebelle.com/la-cathedrale-de-strasbourg/28-cathedrale-de-strasbourg-pinky", product: "PINKY / La Cathédrale de Strasbourg", kind: "original", score: 1 },
  "belle-rouge": { url: "https://alsace-rebelle.com/carres-hore/19-68-la-belle-strasbourgeoise-la-cavaliere", product: "LA CAVALIÈRE / La Belle Strasbourgeoise", kind: "print", score: 1 },
  "cath-bleu-vertical-h": { url: "https://alsace-rebelle.com/la-cathedrale-de-strasbourg/30-cathedrale-de-strasbourg-face-a-la-dame", product: "FACE À LA DAME / La Cathédrale de Strasbourg", kind: "original", score: 1 },
  "belle-orange-h": { url: "https://alsace-rebelle.com/la-belle-strasbourgeoise-se-re-belle/35-la-belle-strasbourgeoise-la-dame", product: "CHESS / La Dame, Le Cavalier & Le Fou / La Belle Strasbourgeoise", kind: "original", score: 1 },
  "cath-rouge": { url: "https://alsace-rebelle.com/la-cathedrale-de-strasbourg/8-cathedrale-de-strasbourg-emotions", product: "ÉMOTIONS / La Cathédrale de Strasbourg", kind: "original", score: 1 },
  "cath-turquoise-h": { url: "https://alsace-rebelle.com/la-cathedrale-de-strasbourg/29-cathedrale-de-strasbourg-rayon-vert", product: "RAYON VERT / La Cathédrale de Strasbourg", kind: "original", score: 1 },
  "belle-gris-h": { url: "https://alsace-rebelle.com/carres-hore/15-61-la-belle-strasbourgeoise-re-pere", product: "[Re]PÈRE / La Belle Strasbourgeoise", kind: "print", score: 1 },
  "cath-bleu-h": { url: "https://alsace-rebelle.com/la-cathedrale-de-strasbourg/27-cathedrale-de-strasbourg-luna-blue", product: "LUNA BLUE / La Cathédrale de Strasbourg", kind: "original", score: 0.85, check: true },
  "belle-vert-h": { url: "https://alsace-rebelle.com/carres-hore/17-65-la-belle-strasbourgeoise-promenade", product: "PROMENADE / La Belle Strasbourgeoise", kind: "print", score: 1 },
  "belle-brun-h": { url: "https://alsace-rebelle.com/la-belle-strasbourgeoise-se-re-belle/32-la-belle-strasbourgeoise-re-ve-d-une-promenade-sous-les-sakura", product: "[RÊ]VE d'une promenade sous les Sakura / La Belle Strasbourgeoise", kind: "original", score: 1 },
  "opera-premiere": { url: "https://alsace-rebelle.com/opera-national-du-rhin-onr-strasbourg/48-98-opera-national-du-rhin-la-premiere", product: "LA PREMIÈRE / L'Opéra National du Rhin", kind: "original", score: 1 },
  "opera-fauteuils": { url: "https://alsace-rebelle.com/opera-national-du-rhin-onr-strasbourg/47-79-opera-national-du-rhin-corps-a-corps", product: "CORPS À CORPS / L'Opéra National du Rhin", kind: "original", score: 1 },
  "opera-scene-or-cadre2": { url: "https://alsace-rebelle.com/opera-national-du-rhin-onr-strasbourg/46-103-opera-national-du-rhin-scene", product: "LA SCÈNE / L'Opéra National du Rhin / L'ONR", kind: "original", score: 1 },
  "opera-salle-cadre2": { url: "https://alsace-rebelle.com/opera-national-du-rhin-onr-strasbourg/57-105-le-lustre-l-opera-national-du-rhin-l-onr", product: "LE LUSTRE / L'Opéra National du Rhin / L'ONR", kind: "original", score: 1 },
};
