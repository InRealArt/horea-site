/**
 * Les médias (images, vidéo) vivent dans le bucket R2, pas dans le dépôt.
 * NEXT_PUBLIC_ASSETS_URL est l'URL publique du dossier du site dans le bucket, sans slash final.
 * Sans elle, les chemins restent locaux (/img/…, /th/…, /video/…) : utile en développement.
 */
const BASE = (process.env.NEXT_PUBLIC_ASSETS_URL ?? "").replace(/\/+$/, "");

export const asset = (path: string) => `${BASE}${path}`;
