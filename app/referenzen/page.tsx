import type { Metadata } from "next";
import Image from "next/image";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";
import ReviewCard from "@/app/components/cards/ReviewCard";
import { reviews } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Referenzen | LOEWE Meister. Hand. Werk.",
  description:
    "Kundenmeinungen und Bilder unserer Projekte: Bodenbeschichtungen, fugenlose Bäder und Renovierungen von LOEWE Meister. Hand. Werk. aus Reutlingen.",
};

const projekte = [
  { src: "/images/referenzen/projekt-bodenbeschichtung.jpg", width: 1400, height: 1867, titel: "Bodenbeschichtung", alt: "Ein Mitarbeiter von LOEWE trägt in einem hellen Wohnraum eine fugenlose Bodenbeschichtung auf." },
  { src: "/images/referenzen/projekt-kueche.jpg", width: 1400, height: 2488, titel: "Fugenloser Boden in der Küche", alt: "Moderne Küche mit dunkler Kücheninsel und fugenlosem Boden in hellem Grau." },
  { src: "/images/referenzen/projekt-wohnraum.jpg", width: 1600, height: 1200, titel: "Renovierung Wohnraum", alt: "Renovierter Wohnraum mit Holzboden und großer Panorama-Fensterfront ins Grüne." },
  { src: "/images/referenzen/projekt-versiegelung.jpg", width: 1400, height: 1867, titel: "Versiegelung", alt: "Ein Mitarbeiter versiegelt einen fugenlosen Boden mit einer Rolle." },
  { src: "/images/referenzen/projekt-badezimmer.jpg", width: 1400, height: 1867, titel: "Fugenloses Badezimmer", alt: "Badezimmer mit fugenlosen Wänden in Grau und weißem Waschbecken." },
  { src: "/images/referenzen/projekt-dusche.jpg", width: 1600, height: 1200, titel: "Fugenlose Dusche", alt: "Badezimmer mit fugenloser Duschwand in Anthrazit, Wand-WC und Holzboden." },
];

export default function ReferenzenPage() {
  return <>
    <main>
      <PageHero
        left="Kundenmeinungen"
        title="Referenzen"
        right="& Bilder unserer Projekte"
        image="/images/header-referenzen.jpg"
      />
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Für uns zählt <br />jede Meinung</h2>
            <div className="line"></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ marginTop: 64, maxWidth: 640 }} className="mobile-left">Zufriedene Kundinnen und Kunden sind unser schönster Lohn. Hier erzählen einige von ihnen, wie sie die Zusammenarbeit mit LOEWE Meister. Hand. Werk. erlebt haben.</p>
          </Reveal>
        </section>

        <section>
          <div className="content section-content">
            <h2 className="h2-left">Kundenstimmen und Bewertungen</h2>
            <div className="review-grid">
              {reviews.map((review) => (
                <ReviewCard key={review.name} {...review} />
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="content section-content">
            <h2 className="h2-left">Bilder sagen mehr als 1000 Worte</h2>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Fotos unserer Arbeit und unserer Projekte – von der Bodenbeschichtung bis zum fugenlosen Badezimmer.</p>
            <div className="referenzen-galerie">
              {projekte.map((p) => (
                <figure key={p.src} className="referenzen-projekt">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <figcaption>{p.titel}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
