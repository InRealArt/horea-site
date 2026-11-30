# HORÉA

Site de l'artiste plasticienne HORÉA : Next.js (App Router), Tailwind, pnpm.

## Démarrer

```bash
pnpm install
pnpm dev
```

Ouvrir http://localhost:3000.

## Médias

Les images et la vidéo ne sont pas dans le dépôt : elles sont hébergées sur Cloudflare R2.

- Bucket : `inrealart-images`
- Dossier : `AGENCE-SERVICES/Horea/site` (sous-dossiers `img/`, `th/`, `video/`)
- Variable `NEXT_PUBLIC_ASSETS_URL` : URL publique de ce dossier (voir `.env.example`). Sans elle, le site cherche les médias en local, dans `public/`.

### Envoyer les médias

1. Installer [rclone](https://rclone.org/install/), puis créer une clé API R2 (Cloudflare, R2, *Manage API tokens*, droit *Object Read & Write* limité au bucket).
2. Déclarer le remote une fois : `rclone config` (type `s3`, provider `Cloudflare`, nom `r2`, avec la clé et l'endpoint `https://<account-id>.r2.cloudflarestorage.com`).
3. Lancer :

```bash
pnpm assets:upload
```

rclone n'envoie que les fichiers nouveaux ou modifiés. Toute image est au format webp (le svg est accepté).

## Commits

Un hook `commit-msg` (dossier `.githooks`, activé par `pnpm install`) contrôle les messages de commit.
