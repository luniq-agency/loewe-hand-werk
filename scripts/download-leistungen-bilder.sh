#!/usr/bin/env bash
# Lädt die Bilder der Leistungsseiten von loewe-handwerk.de nach public/images/leistungen/
# Aufruf aus dem Projektordner:  bash scripts/download-leistungen-bilder.sh
set -euo pipefail

cd "$(dirname "$0")/.."
DEST="public/images/leistungen"
mkdir -p "$DEST"

BASE="https://i0.wp.com/loewe-handwerk.de/wp-content/uploads/2024/02"

# Zieldatei|Quelle
FILES=(
  # Hero-Bilder
  "boeden.webp|boden.webp?fit=1800%2C1012&ssl=1"
  "fassadenarbeiten.webp|fassaden.webp?fit=1800%2C1012&ssl=1"
  "fugenlos.jpeg|fugenlos-gross-scaled-1.jpeg?fit=1600%2C897&ssl=1"
  "kreativtechnik.webp|kreativtechnik.webp?fit=1800%2C1012&ssl=1"
  "malerarbeiten.jpeg|malerarbeiten-1-scaled-1.jpeg?fit=1600%2C1067&ssl=1"
  "schimmelentfernung.jpeg|hero.jpeg?fit=2000%2C1500&ssl=1"
  "trockenbau.webp|trockenbau.webp?fit=1800%2C1012&ssl=1"
  "waermedaemmung.webp|waermedaemmung.webp?fit=1800%2C1012&ssl=1"
  "wasserschaeden.jpeg|wasserschaden.jpeg?fit=2000%2C1335&ssl=1"
  # Hochformat-Karten für die Startseite
  "karte-malerarbeiten.webp|malerarbeiten.webp?fit=1012%2C1800&ssl=1"
  "karte-fugenlos.webp|fugenlos.webp?fit=1012%2C1800&ssl=1"
  "karte-boeden.webp|boden-1.webp?fit=1012%2C1800&ssl=1"
  "karte-schimmelentfernung.jpeg|schimmelentfernung.jpeg?fit=1200%2C800&ssl=1"
  # Böden
  "boden-verlegearbeiten.jpg|boden-verlegearbeiten.jpg?fit=800%2C400&ssl=1"
  "boden-beschichtung.jpg|boden-beschichtung.jpg?fit=800%2C400&ssl=1"
  # Fassaden
  "fassaden-aussenputz.jpg|fassaden-aussenputz.jpg?fit=800%2C400&ssl=1"
  "fassaden-betonschutz.jpg|fassaden-betonschutz.jpg?fit=800%2C400&ssl=1"
  "fassaden-schutzanstriche.jpg|fassaden-schutzanstriche.jpg?fit=800%2C400&ssl=1"
  # Fugenlos
  "fugenlos-planung.jpg|fugenlos-planung.jpg?fit=800%2C400&ssl=1"
  "fugenlos-installation.jpg|fugenlos-installation.jpg?fit=800%2C400&ssl=1"
  "fugenlos-pflege.jpg|fugenlos-pflege.jpg?fit=800%2C400&ssl=1"
  # Kreativtechnik
  "kreativ-effektbeschichtungen.jpg|14184.jpg?fit=1200%2C736&ssl=1"
  "kreativ-zierprofile.jpeg|zierprofile.jpeg?fit=1200%2C767&ssl=1"
  "kreativ-wandbelaege.jpeg|walltattoo.jpeg?fit=1200%2C800&ssl=1"
  "kreativ-schmucktechniken.jpg|4967.jpg?fit=1200%2C686&ssl=1"
  # Malerarbeiten
  "malerarbeiten-malen.jpg|malerarbeiten-malen.jpg?fit=800%2C400&ssl=1"
  "malerarbeiten-tapezieren.jpg|malerarbeiten-tapezieren.jpg?fit=800%2C400&ssl=1"
  "malerarbeiten-lackieren.jpg|malerarbeiten-lackieren.jpg?fit=800%2C400&ssl=1"
  "malerarbeiten-innenputz.jpg|malerarbeiten-innenputz.jpg?fit=800%2C400&ssl=1"
  "malerarbeiten-akustikbelaege.jpg|marlerarbeiten-akustikbelaege.jpg?fit=800%2C400&ssl=1"
  "malerarbeiten-renovierung.jpg|malerarbeiten-renovierung.jpg?fit=800%2C400&ssl=1"
  # Schimmelentfernung
  "schimmelentfernung-analyse.jpg|schimmelentfernung-analyse.jpg?fit=800%2C400&ssl=1"
  "schimmelentfernung-entfernung.jpg|schimmelentfernung-entfernung.jpg?fit=800%2C400&ssl=1"
  "schimmelentfernung-praevention.jpg|schimmelentfernung-praevention.jpg?fit=800%2C400&ssl=1"
  # Wärmedämmung
  "waermedaemmung-fassaden.jpg|waermedaemmung-fassaden.jpg?fit=800%2C400&ssl=1"
  "waermedaemmung-dachboden.jpg|waermedaemmung-dachboden.jpg?fit=800%2C400&ssl=1"
  "waermedaemmung-foerderung.jpg|waermedaemmung-foerderung.jpg?fit=800%2C400&ssl=1"
  # Wasserschäden
  "wasserschaden-soforthilfe.jpg|wasserschaden-soforthilfe.jpg?fit=800%2C400&ssl=1"
  "wasserschaden-renovierung.jpg|wasserschaden-renovierung.jpg?fit=800%2C400&ssl=1"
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
