"use client";

import { useEffect, useState } from "react";

type Farbe = { name: string; hex: string; gruppe: string };

/** Farbpalette des Fächers – Reihenfolge = Reihenfolge im Fächer */
export const FARBEN: Farbe[] = [
  { name: "Kalkweiß", hex: "#F4F1EA", gruppe: "Weiß & Grau" },
  { name: "Leinen", hex: "#E9E2D3", gruppe: "Weiß & Grau" },
  { name: "Kieselgrau", hex: "#C9C5BC", gruppe: "Weiß & Grau" },
  { name: "Betongrau", hex: "#9A9893", gruppe: "Weiß & Grau" },
  { name: "Anthrazit", hex: "#3E4042", gruppe: "Weiß & Grau" },
  { name: "Sand", hex: "#D8C3A0", gruppe: "Erdtöne" },
  { name: "Mustard", hex: "#C59C5D", gruppe: "Erdtöne" },
  { name: "Terrakotta", hex: "#B86B4B", gruppe: "Erdtöne" },
  { name: "Earth Red", hex: "#A65347", gruppe: "Erdtöne" },
  { name: "Umbra", hex: "#6B5643", gruppe: "Erdtöne" },
  { name: "Salbei", hex: "#A9B39A", gruppe: "Grüntöne" },
  { name: "Smoke Green", hex: "#737C70", gruppe: "Grüntöne" },
  { name: "Olivgrün", hex: "#6E6B3F", gruppe: "Grüntöne" },
  { name: "Tannengrün", hex: "#2F4A3E", gruppe: "Grüntöne" },
  { name: "Nebelblau", hex: "#B8C4CC", gruppe: "Blautöne" },
  { name: "Denim Blue", hex: "#718797", gruppe: "Blautöne" },
  { name: "Taubenblau", hex: "#5E7384", gruppe: "Blautöne" },
  { name: "Nachtblau", hex: "#263445", gruppe: "Blautöne" },
];

const FAECHER_WINKEL = 120; // Öffnungswinkel des Fächers in Grad

/** Vorschau-Motive: Foto + Maske (Alpha = einzufärbende Fläche) */
const SZENEN = {
  innen: {
    label: "Innenraum",
    bild: "/images/farbfaecher/raum.jpg",
    maske: "/images/farbfaecher/raum-wand-maske.png",
    alt: (farbe: string) => `Wohnzimmer mit Wand in ${farbe}`,
  },
  bad: {
    label: "Badezimmer",
    bild: "/images/farbfaecher/bad.jpg",
    maske: "/images/farbfaecher/bad-wand-maske.png",
    alt: (farbe: string) => `Badezimmer mit Wand in ${farbe} über weißen Fliesen`,
  },
  aussen: {
    label: "Außenansicht",
    bild: "/images/farbfaecher/haus.jpg",
    maske: "/images/farbfaecher/haus-fassade-maske-v2.png",
    alt: (farbe: string) => `Einfamilienhaus mit Fassade in ${farbe}`,
  },
} as const;

type Szene = keyof typeof SZENEN;

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

/** helle Farbe → dunkle Schrift und umgekehrt */
function isLight(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
}

export default function FarbFaecher() {
  const [index, setIndex] = useState(15); // Start: Denim Blue
  const [transparenz, setTransparenz] = useState(0); // 0 % = voll deckend
  const [szene, setSzene] = useState<Szene>("innen");
  const [offen, setOffen] = useState(false); // Fächer im Dock geöffnet?
  const motiv = SZENEN[szene];

  const farbe = FARBEN[index];
  const { r, g, b } = hexToRgb(farbe.hex);
  const deckkraft = 1 - transparenz / 100;
  const alphaHex = Math.round(deckkraft * 255).toString(16).padStart(2, "0").toUpperCase();
  const step = FAECHER_WINKEL / (FARBEN.length - 1);

  // Fächer mit Escape schließen
  useEffect(() => {
    if (!offen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOffen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [offen]);

  const waehleFarbe = (i: number) => {
    setIndex(i);
    // kurz die Auswahl im Fächer zeigen, dann schließen, damit das Ergebnis sichtbar wird
    window.setTimeout(() => setOffen(false), 300);
  };

  return (
    <div className={`farbfaecher${offen ? " is-open" : ""}`}>
      <div className="farbfaecher-viewport">
        {/* Vorschau über die volle Breite */}
        <div className="farbfaecher-stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={motiv.bild}
            className="farbfaecher-room-photo"
            src={motiv.bild}
            alt={motiv.alt(farbe.name)}
            width={1600}
            height={1066}
          />
          {/* Farbschicht nur auf Wand bzw. Fassade (Maske), per multiply bleibt die Struktur sichtbar */}
          <div
            className="farbfaecher-wall-tint"
            aria-hidden="true"
            style={{
              backgroundColor: farbe.hex,
              opacity: deckkraft,
              WebkitMaskImage: `url("${motiv.maske}")`,
              maskImage: `url("${motiv.maske}")`,
            }}
          />
        </div>

        {/* Umschalter Innen/Außen – oben links */}
        <div className="farbfaecher-szenen" role="tablist" aria-label="Vorschau wählen">
          {(Object.keys(SZENEN) as Szene[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={szene === key}
              className={`farbfaecher-szene${szene === key ? " is-active" : ""}`}
              onClick={() => setSzene(key)}
            >
              {SZENEN[key].label}
            </button>
          ))}
        </div>

        {/* Unschärfe über der Vorschau, solange der Fächer offen ist – Klick schließt */}
        <div className="farbfaecher-backdrop" aria-hidden="true" onClick={() => setOffen(false)} />

        {/* Dock unten: geschlossen nur die Leiste, geöffnet fährt der Fächer heraus */}
        <div className="farbfaecher-dock">
          <div className="farbfaecher-fan-wrapper" id="farbfaecher-fan" inert={!offen}>
            <div className="farbfaecher-fan" role="radiogroup" aria-label="Farbe auswählen">
              {FARBEN.map((f, i) => {
                const winkel = -FAECHER_WINKEL / 2 + i * step;
                const aktiv = i === index;
                return (
                  <button
                    key={f.hex}
                    type="button"
                    role="radio"
                    aria-checked={aktiv}
                    aria-label={`${f.name} (${f.hex})`}
                    title={f.name}
                    className={`farbfaecher-strip${aktiv ? " is-active" : ""}`}
                    style={{
                      backgroundColor: f.hex,
                      color: isLight(f.hex) ? "#000" : "#fff",
                      transform: `translateX(-50%) rotate(${winkel}deg) translateY(${aktiv ? -28 : 0}px)`,
                      zIndex: aktiv ? FARBEN.length + 1 : i,
                    }}
                    onClick={() => waehleFarbe(i)}
                  >
                    <span className="farbfaecher-strip-label">{f.name}</span>
                  </button>
                );
              })}
              <div className="farbfaecher-pivot" aria-hidden="true" />
            </div>
          </div>

          <button
            type="button"
            className="farbfaecher-dock-toggle"
            aria-expanded={offen}
            aria-controls="farbfaecher-fan"
            onClick={() => setOffen((o) => !o)}
          >
            <span className="farbfaecher-dock-swatch" style={{ backgroundColor: farbe.hex }} aria-hidden="true" />
            <span>{offen ? "Farbfächer schließen" : "Farbfächer öffnen"}</span>
            <span className="farbfaecher-dock-chevron" aria-hidden="true">{offen ? "▾" : "▴"}</span>
          </button>
        </div>
      </div>

      {/* Info-Box – unten rechts, fester Hintergrund */}
      <aside className="farbfaecher-info" aria-label="Details zur gewählten Farbe">
        <div className="farbfaecher-info-head">
          <span className="farbfaecher-info-swatch" style={{ backgroundColor: farbe.hex }} aria-hidden="true" />
          <div>
            <span className="farbfaecher-gruppe">{farbe.gruppe}</span>
            <h3 className="farbfaecher-name">{farbe.name}</h3>
          </div>
        </div>

        <dl className="farbfaecher-werte">
          <div><dt>HEX</dt><dd>{farbe.hex}{transparenz > 0 ? alphaHex : ""}</dd></div>
          <div><dt>RGB</dt><dd>{r}, {g}, {b}</dd></div>
          <div><dt>Deckkraft</dt><dd>{Math.round(deckkraft * 100)} %</dd></div>
        </dl>

        <label className="farbfaecher-slider-label" htmlFor="transparenz">
          Transparenz <span>{transparenz} %</span>
        </label>
        <input
          id="transparenz"
          className="farbfaecher-slider"
          type="range"
          min={0}
          max={90}
          step={5}
          value={transparenz}
          onChange={(e) => setTransparenz(Number(e.target.value))}
          style={{ accentColor: farbe.hex }}
        />
        <p className="farbfaecher-disclaimer">
          Farben können am Bildschirm abweichen. Gerne bringen wir echte Farbmuster zu Ihnen nach Hause.
        </p>
      </aside>
    </div>
  );
}
