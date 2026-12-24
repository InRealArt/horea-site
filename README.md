# HORÉA

Site de l'artiste plasticienne HORÉA : Next.js (App Router), Tailwind, pnpm.

## Démarrer

```bash
pnpm install
pnpm dev
```

Ouvrir http://localhost:3000.

## Langues

Français (`/fr`, par défaut) et anglais (`/en`), selon le [guide Next.js](https://nextjs.org/docs/app/guides/internationalization). Une adresse sans préfixe est redirigée par `proxy.ts` selon la langue du navigateur.

Les textes sont dans `app/[lang]/dictionaries/fr.json` et `en.json` (mêmes clés). Les titres d’œuvres et d’articles restent en français, dans `lib/data.ts`.

## Médias

Les images et la vidéo ne sont pas dans le dépôt : elles sont hébergées sur Cloudflare R2.

- Bucket : `inrealart-images`
- Dossier : `AGENCE-SERVICES/Horea/site` (sous-dossiers `img/`, `th/`, `video/`)
- URL publique du bucket : https://pub-d7df68395d644bd3bc80d24168d6d8be.r2.dev
- Variable `NEXT_PUBLIC_ASSETS_URL` : URL publique de ce dossier, soit `https://pub-d7df68395d644bd3bc80d24168d6d8be.r2.dev/AGENCE-SERVICES/Horea/site` (voir `.env.example`). Sans elle, le site cherche les médias en local, dans `public/`.

### Envoyer les médias

1. Installer [rclone](https://rclone.org/install/), puis créer une clé API R2 (Cloudflare, R2, *Manage API tokens*, droit *Object Read & Write* limité au bucket).
2. Soit mettre les clés dans `.env` (`R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_ENDPOINT`, voir `.env.example`), soit déclarer le remote une fois avec `rclone config` (type `s3`, provider `Cloudflare`, nom `r2`, avec la clé et l'endpoint `https://<account-id>.r2.cloudflarestorage.com`).
3. Lancer :

```bash
pnpm assets:upload
```

rclone n'envoie que les fichiers nouveaux ou modifiés et ne supprime jamais rien dans le bucket et n'écrase aucun fichier déjà présent (un fichier existant au même chemin est laissé tel quel). `DRY_RUN=1 pnpm assets:upload` simule l'envoi sans rien écrire. Toute image est au format webp (le svg est accepté).

## Commits

Un hook `commit-msg` (dossier `.githooks`, activé par `pnpm install`) contrôle les messages de commit.
