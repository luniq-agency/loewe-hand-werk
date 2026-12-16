#!/usr/bin/env bash
# Lädt die Projektfotos der Referenzen-Seite von loewe-handwerk.de nach public/images/referenzen/
# Aufruf aus dem Projektordner:  bash scripts/download-referenzen-bilder.sh
set -euo pipefail

cd "$(dirname "$0")/.."
DEST="public/images/referenzen"
mkdir -p "$DEST"

BASE="https://i0.wp.com/loewe-handwerk.de/wp-content/uploads/2024/02"

FILES=(
  "projekt-bodenbeschichtung.jpg|20231025_134318-scaled.jpg?w=1400&ssl=1"
  "projekt-kueche.jpg|IMG-20231102-WA0000.jpg?w=1400&ssl=1"
  "projekt-wohnraum.jpg|5c3673963475fc5fb9b4e0f0f16958ff-scaled.jpg?w=1600&ssl=1"
  "projekt-versiegelung.jpg|20231018_104848-scaled.jpg?w=1400&ssl=1"
  "projekt-badezimmer.jpg|IMG-20230922-WA0019.jpg?w=1400&ssl=1"
  "projekt-dusche.jpg|IMG-20221013-WA0044.jpg?w=1600&ssl=1"
)

fail=0
for entry in "${FILES[@]}"; do
  target="${entry%%|*}"
  source="${entry#*|}"
  if curl -fsSL "$BASE/$source" -o "$DEST/$target"; then
    echo "✓ $target"
  else
    echo "✗ $target ($BASE/$source)"
    fail=1
  fi
done

exit $fail
