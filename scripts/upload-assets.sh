#!/usr/bin/env bash
# Envoie les médias (public/img, public/th, public/video) vers le bucket R2.
# Prérequis : rclone, avec un remote S3 nommé "r2" pointant sur Cloudflare R2 (voir README, section Médias).
# Les identifiants restent dans la configuration de rclone : ils ne sont jamais dans le dépôt.
# Garantie : ce script n'ajoute que des fichiers absents du bucket. Il ne supprime rien (aucun sync, delete, purge ou move)
# et n'écrase aucun fichier déjà présent (--ignore-existing), même au même chemin.
# Ajoute des fichiers sans jamais en supprimer. DRY_RUN=1 pnpm assets:upload : simulation, rien n'est envoyé.
set -euo pipefail
cd "$(dirname "$0")/.."

# Valeurs lues dans .env si présent, sinon valeurs par défaut du projet.
if [ -f .env ]; then set -a; . ./.env; set +a; fi
REMOTE="${R2_REMOTE:-r2}"

# Si les clés sont dans .env, rclone n'a pas besoin de "rclone config" : le remote est défini à la volée.
if [ -n "${R2_ACCESS_KEY_ID:-}" ]; then
  : "${R2_SECRET_ACCESS_KEY:?R2_SECRET_ACCESS_KEY manque dans .env}"
  : "${R2_ENDPOINT:?R2_ENDPOINT manque dans .env}"
  R2_ENDPOINT="${R2_ENDPOINT%/}"
  # L'endpoint s'arrête au nom de domaine : le bucket n'en fait pas partie, sinon les fichiers partent au mauvais endroit.
  if [[ "$R2_ENDPOINT" =~ ^https?://[^/]+/. ]]; then
    echo "R2_ENDPOINT ne doit pas contenir de chemin ni le nom du bucket : https://<account-id>.r2.cloudflarestorage.com" >&2
    exit 1
  fi
  export RCLONE_CONFIG_R2_TYPE=s3
  export RCLONE_CONFIG_R2_PROVIDER=Cloudflare
  export RCLONE_CONFIG_R2_ACCESS_KEY_ID="$R2_ACCESS_KEY_ID"
  export RCLONE_CONFIG_R2_SECRET_ACCESS_KEY="$R2_SECRET_ACCESS_KEY"
  export RCLONE_CONFIG_R2_ENDPOINT="$R2_ENDPOINT"
  REMOTE="r2"
fi
BUCKET="${R2_BUCKET:-inrealart-images}"
PREFIX="${R2_PREFIX:-AGENCE-SERVICES/Horea/site}"

command -v rclone >/dev/null || { echo "rclone n'est pas installé : https://rclone.org/install/" >&2; exit 1; }

for dir in img th video; do
  [ -d "public/$dir" ] || { echo "public/$dir est absent, rien à envoyer pour ce dossier" >&2; continue; }
  echo "→ $dir vers $REMOTE:$BUCKET/$PREFIX/$dir"
  rclone copy "public/$dir" "$REMOTE:$BUCKET/$PREFIX/$dir" \
    --progress --transfers 8 --s3-no-check-bucket \
    --header-upload "Cache-Control: public, max-age=604800" \
    --ignore-existing ${DRY_RUN:+--dry-run}
done
echo "Terminé. URL publique des médias : <URL publique du bucket>/$PREFIX"
