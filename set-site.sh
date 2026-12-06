#!/usr/bin/env bash
# Usage : ./set-site.sh <utilisateur-github> [nom-du-depot]
# Remplace tinnd1506 (et le nom du dépôt) dans tout le site : canonical, OG, sitemap, JSON-LD, liens.
set -euo pipefail
USER_GH="${1:?Usage: ./set-site.sh <utilisateur-github> [depot]}"
REPO="${2:-alternext}"
cd "$(dirname "$0")"
files=$(grep -rlE 'tinnd1506' --include='*.html' --include='*.xml' --include='*.txt' --include='*.md' --include='*.json' --include='*.webmanifest' . || true)
for f in $files; do sed -i "s#tinnd1506#${USER_GH}#g" "$f"; done
if [ "$REPO" != "alternext" ]; then
  for f in $(grep -rlE '/alternext' --include='*.html' --include='*.xml' --include='*.txt' --include='*.md' --include='*.webmanifest' .); do
    sed -i "s#github.io/Alternext#github.io/${REPO}#g; s#github.com/${USER_GH}/alternext#github.com/${USER_GH}/${REPO}#g; s#\"/Alternext/#\"/${REPO}/#g" "$f"
  done
fi
echo "OK → https://${USER_GH}.github.io/${REPO}/"
