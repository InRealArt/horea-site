/**
 * Adresse publique du site, sans slash final : liens canoniques, sitemap, partage.
 * NEXT_PUBLIC_SITE_URL la fixe ; à défaut on prend le domaine de production de Vercel, puis localhost en développement.
 */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000")).replace(/\/+$/, "");
