export type Review = {
  /** Name, wie er angezeigt werden soll, z.B. "Julian F." */
  name: string;
  /** Text der Bewertung */
  text: string;
  /** Sterne von 1 bis 5 */
  rating: number;
  /** Optional: Herkunft oder Leistung, z.B. "Google" oder "Bodenarbeiten" */
  source?: string;
  /** Optional: Datum der Bewertung, z.B. "2024-03" */
  date?: string;
};

/**
 * Kundenbewertungen – werden auf der Startseite und unter /referenzen angezeigt.
 * Reihenfolge = Anzeigereihenfolge.
 */
export const reviews: Review[] = [
  {
    name: "Julian F.",
    source: "Kundenbewertung, MyHammer",
    rating: 5,
    text: "Super Typ, Arbeit top, immer zuverlässig und offen für Auftragserweiterung, sehr nette Mitarbeiter, tolles Team. Kann man nur empfehlen.",
  },
  {
    name: "Nicole S.",
    source: "Bodenbearbeitung",
    rating: 5,
    text: "Herr Loewe und sein Team haben eine klasse Arbeit abgegeben. Doch, was mich noch mehr beeindruckt hat, war die schnelle Reaktionszeit, das immer auf dem Laufenden halten über den Projektstand und den gesunden Menschenverstand mit dem die wirklich notwendigen Arbeiten eingeschätzt wurden.",
  },
];
