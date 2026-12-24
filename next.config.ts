import type { NextConfig } from "next";
import { createSecurityHeaders } from "./lib/security-headers";

// Les médias sont servis par le bucket R2 : son origine doit être autorisée pour les images et la vidéo.
const mediaOrigin = process.env.NEXT_PUBLIC_ASSETS_URL ? new URL(process.env.NEXT_PUBLIC_ASSETS_URL).origin : undefined;
const securityHeaders = createSecurityHeaders({
  development: process.env.NODE_ENV === "development",
  imgSrc: mediaOrigin ? [mediaOrigin] : [],
  mediaSrc: mediaOrigin ? [mediaOrigin] : [],
});

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Recommandé quand la racine est un segment dynamique (app/[lang]) : une vraie page 404.
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
